// Vercel Serverless Function: /api/analyze
// Reads NVIDIA_API_KEY from environment variables (never hardcoded).

interface AnalyzeRequest {
  text?: string;
  mode?: string;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'NVIDIA_API_KEY not configured' });
  }

  const body: AnalyzeRequest = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  const text = (body.text || '').trim();
  const mode = body.mode || 'teks';

  if (!text) {
    return res.status(400).json({ error: 'Teks klaim wajib diisi' });
  }

  const systemPrompt = `Anda adalah mesin verifikasi informasi SANAD (Sistem Analisis Narasi dan Adab Digital) berbasis kritik sanad-matan dan prinsip tabayyun Al-Qur'an.
Analisis klaim pengguna dan balas HANYA dengan JSON valid (tanpa markdown) sesuai skema berikut:
{
  "title": "judul singkat maksimal 6 kata",
  "status": "munqathi" | "muttashil" | "syubhat",
  "statusLabel": "Putus Sanad (munqathi’)" | "Sanad Tersambung (muttashil)" | "Perlu Tabayyun (majhul)",
  "confidence": 85,
  "summary": "ringkasan 1 kalimat termasuk keyakinan sistem",
  "naqdMatan": "analisis isi/matan dan indikasi manipulasi atau kesesuaian fakta",
  "qaulanSadidaSuggestion": "kalimat saran klarifikasi yang santun (qaulan sadida)",
  "references": ["Mafindo", "Komdigi", "CekFakta.com"],
  "chain": [
    {
      "id": "n1",
      "label": "nama simpul sumber",
      "detail": "Tsiqah/Majhul/Matruk: penjelasan singkat",
      "grade": "tsiqah" | "majhul" | "matruk",
      "connector": "solid" | "broken" | "none"
    }
  ]
}`;

  try {
    const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'meta/llama-3.1-70b-instruct',
        temperature: 0.2,
        max_tokens: 800,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Mode input: ${mode}\nKlaim:\n${text}` },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(502).json({ error: 'Upstream NVIDIA error', detail: errText });
    }

    const data = await response.json();
    const rawContent: string = data?.choices?.[0]?.message?.content || '';
    const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(502).json({ error: 'Invalid JSON from NVIDIA' });
    }

    const parsed = JSON.parse(jsonMatch[0]);
    return res.status(200).json({
      id: `ai-${Date.now()}`,
      rawInput: text,
      mode,
      createdAt: new Date().toISOString(),
      ...parsed,
    });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}
