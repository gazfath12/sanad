// Vercel Serverless Function: /api/analyze
// Reads GROQ_API_KEY from environment variables (never hardcoded).

interface AnalyzeRequest {
  text?: string;
  mode?: string;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'GROQ_API_KEY not configured' });
  }

  const body: AnalyzeRequest = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  const text = (body.text || '').trim();
  const mode = body.mode || 'teks';

  if (!text) {
    return res.status(400).json({ error: 'Teks klaim wajib diisi' });
  }

  const systemPrompt = `Anda adalah mesin verifikasi informasi SANAD (Sistem Analisis Narasi dan Adab Digital) berbasis kritik sanad-matan dan prinsip tabayyun Al-Qur'an.
Analisis klaim pengguna dan balas HANYA dengan JSON valid sesuai skema berikut:
{
  "title": "judul singkat maksimal 6 kata",
  "status": "munqathi" | "muttashil" | "syubhat",
  "statusLabel": "Putus Sanad (munqathi’)" | "Sanad Tersambung (muttashil)" | "Perlu Tabayyun (majhul)",
  "confidence": angka 50-99,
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
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Mode input: ${mode}\nKlaim:\n${text}` },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(502).json({ error: 'Upstream AI error', detail: errText });
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content) {
      return res.status(502).json({ error: 'Empty AI response' });
    }

    const parsed = JSON.parse(content);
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
