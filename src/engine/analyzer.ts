import type { ClaimAnalysis, InputMode, SanadNode } from '../types/sanad';
import { DEFAULT_CLAIM_BANSOS, DEFAULT_CLAIM_KRIPTO } from '../data/mockSanadData';

const URGENCY_PATTERNS = [
  /sebarkan\s+sebelum\s+dihapus/i,
  /viralkan/i,
  /diteruskan\s+berkali-?kali/i,
  /segera\s+klik/i,
  /untung\s+\d+%/i,
  /hadiah\s+langsung/i,
  /bansos\s+tahap/i,
  /darurat.*rekening\s+pribadi/i,
];

const TOXIC_PATTERNS = [
  /bodoh|goblok|kafir|sesat|bunuh|hancurkan|penipu/i,
];

const TRUSTED_DOMAINS = [
  'komdigi.go.id',
  'kemensos.go.id',
  'kemenag.go.id',
  'mui.or.id',
  'turnbackhoax.id',
  'cekfakta.com',
  'antaranews.com',
  'bmkg.go.id',
];

const SUSPICIOUS_LINK_PATTERNS = [
  /bit\.ly|tinyurl\.com|s\.id|cutt\.ly/i,
  /\.xyz|\.top|\.click|\.buzz/i,
  /bansos|undian|klaim-?hadiah|kripto-?halal/i,
];

export function analyzeClaim(rawInput: string, mode: InputMode = 'teks'): ClaimAnalysis {
  const text = rawInput.trim();
  const lower = text.toLowerCase();

  if (lower.includes('bansos') && lower.includes('tahap akhir')) {
    return { ...DEFAULT_CLAIM_BANSOS, rawInput: text, mode, createdAt: new Date().toISOString() };
  }

  if (lower.includes('kripto') && (lower.includes('100%') || lower.includes('halal'))) {
    return { ...DEFAULT_CLAIM_KRIPTO, rawInput: text, mode, createdAt: new Date().toISOString() };
  }

  const hasUrgency = URGENCY_PATTERNS.some((re) => re.test(text));
  const hasToxic = TOXIC_PATTERNS.some((re) => re.test(text));
  const hasTrustedDomain = TRUSTED_DOMAINS.some((d) => lower.includes(d));
  const hasSuspiciousLink = SUSPICIOUS_LINK_PATTERNS.some((re) => re.test(text));

  if (hasTrustedDomain && !hasUrgency && !hasSuspiciousLink) {
    const chain: SanadNode[] = [
      {
        id: 'c1',
        label: 'Tautan / Rujukan Resmi',
        detail: 'Tsiqah: domain lembaga terverifikasi',
        grade: 'tsiqah',
        connector: 'solid',
      },
      {
        id: 'c2',
        label: 'Verifikasi Matan',
        detail: 'Tsiqah: tidak ada desakan viral atau manipulasi',
        grade: 'tsiqah',
        connector: 'none',
      },
    ];

    return {
      id: `claim-${Date.now()}`,
      title: text.slice(0, 48) + (text.length > 48 ? '…' : ''),
      rawInput: text,
      mode,
      status: 'muttashil',
      statusLabel: 'Sanad Tersambung (muttashil)',
      confidence: 91,
      summary: 'Keyakinan sistem 91%. Sumber resmi terverifikasi.',
      naqdMatan: hasToxic
        ? 'Sumber jelas, namun terdapat diksi yang berpotensi menyakiti. Pertimbangkan memperhalus kalimat.'
        : 'Narasi selaras dengan rujukan resmi dan tidak mengandung desakan manipulatif.',
      qaulanSadidaSuggestion:
        'Alhamdulillah, kabar ini memiliki rujukan resmi. Tetap bagikan dengan pengantar yang santun dan ringkas.',
      references: ['Komdigi', 'CekFakta.com', 'Mafindo'],
      chain,
      createdAt: new Date().toISOString(),
    };
  }

  if (hasUrgency || hasSuspiciousLink) {
    const confidence = hasUrgency && hasSuspiciousLink ? 92 : 84;
    return {
      id: `claim-${Date.now()}`,
      title: text.slice(0, 48) + (text.length > 48 ? '…' : ''),
      rawInput: text,
      mode,
      status: 'munqathi',
      statusLabel: 'Putus Sanad (munqathi’)',
      confidence,
      summary: `Keyakinan sistem ${confidence}%. Jangan diteruskan.`,
      naqdMatan: hasUrgency
        ? 'Terdapat pola desakan emosional/viral tanpa rujukan resmi yang dapat diverifikasi.'
        : 'Terdapat tautan singkat atau pola alamat yang berisiko mengarah ke penipuan.',
      qaulanSadidaSuggestion:
        'Mohon izin, kabar ini belum memiliki sumber resmi yang terverifikasi. Sebaiknya kita tunggu klarifikasi dulu sebelum meneruskan.',
      references: ['Mafindo (TurnBackHoax.id)', 'Komdigi', 'Fatwa MUI No. 24 Tahun 2017'],
      chain: [
        {
          id: 'c1',
          label: mode === 'url' ? 'Tautan tidak terverifikasi' : 'Pesan berantai / anonim',
          detail: 'Majhul: tidak ada identitas penerbit resmi',
          grade: 'majhul',
          connector: 'solid',
        },
        {
          id: 'c2',
          label: 'Pemeriksaan klaim & matan',
          detail: 'Matruk: terindikasi pola disinformasi/phishing',
          grade: 'matruk',
          connector: 'broken',
        },
        {
          id: 'c3',
          label: 'Sumber primer resmi',
          detail: 'Tidak ditemukan',
          grade: 'matruk',
          connector: 'none',
        },
      ],
      createdAt: new Date().toISOString(),
    };
  }

  return {
    id: `claim-${Date.now()}`,
    title: text.slice(0, 48) + (text.length > 48 ? '…' : ''),
    rawInput: text,
    mode,
    status: 'syubhat',
    statusLabel: 'Perlu Tabayyun (majhul)',
    confidence: 65,
    summary: 'Keyakinan sistem 65%. Sumber primer belum jelas.',
    naqdMatan: hasToxic
      ? 'Terdeteksi diksi keras/emosional. Dianjurkan menahan diri dan mencari rujukan resmi.'
      : 'Belum ditemukan rujukan resmi maupun indikasi hoaks kuat. Lakukan tabayyun sebelum menyebarkan.',
    qaulanSadidaSuggestion:
      'Bismillah, mari kita pastikan dulu kebenaran informasi ini ke sumber resminya sebelum ikut membagikan.',
    references: ['CekFakta.com', 'Mafindo'],
    chain: [
      {
        id: 'c1',
        label: 'Sumber kiriman pengguna',
        detail: 'Majhul: perlu penelusuran penerbit asli',
        grade: 'majhul',
        connector: 'broken',
      },
      {
        id: 'c2',
        label: 'Sumber primer',
        detail: 'Belum terkonfirmasi',
        grade: 'majhul',
        connector: 'none',
      },
    ],
    createdAt: new Date().toISOString(),
  };
}

export async function analyzeClaimAsync(
  rawInput: string,
  mode: InputMode = 'teks'
): Promise<ClaimAnalysis> {
  try {
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: rawInput, mode }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.status && Array.isArray(data.chain)) {
        return data as ClaimAnalysis;
      }
    }
  } catch {
    // Fallback gracefully to local heuristic engine when offline or unconfigured
  }
  return analyzeClaim(rawInput, mode);
}
