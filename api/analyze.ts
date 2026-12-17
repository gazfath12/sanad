// Vercel Serverless Function: /api/analyze
// Reads GEMINI_API_KEY from environment variables (never hardcoded).

interface AnalyzeRequest {
  text?: string;
  mode?: string;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'GEMINI_API_KEY not configured' });
  }

  const body: AnalyzeRequest = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  const text = (body.text || '').trim();
  const mode = body.mode || 'teks';

  if (!text) {
    return res.status(400).json({ error: 'Teks klaim wajib diisi' });
  }

  const prompt = `Anda adalah mesin verifikasi informasi SANAD (Sistem Analisis Narasi dan Adab Digital) berbasis kritik sanad-matan dan prinsip tabayyun Al-Qur'an.
Analisis klaim pengguna berikut dan balas HANYA dengan JSON valid sesuai skema ini:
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
}

Mode input: ${mode}
Klaim:
${text}`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return res.status(502).json({ error: 'Upstream Gemini error', detail: errText });
    }

    const data = await response.json();
    const content = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!content) {
      return res.status(502).json({ error: 'Empty Gemini response' });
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
