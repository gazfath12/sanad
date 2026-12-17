import type { ClaimAnalysis, MadrasahCase, RadarAlert } from '../types/sanad';

export const DEFAULT_CLAIM_BANSOS: ClaimAnalysis = {
  id: 'bansos-tahap-akhir',
  title: 'Tautan bansos tahap akhir',
  rawInput: 'Segera klik tautan bansos tahap akhir sebelum dihapus! Diteruskan berkali-kali.',
  mode: 'teks',
  status: 'munqathi',
  statusLabel: 'Putus Sanad (munqathi’)',
  confidence: 88,
  summary: 'Keyakinan sistem 88%. Jangan diteruskan.',
  naqdMatan: 'Ada desakan “Sebarkan sebelum dihapus!”. Tidak ada rilis resmi yang mendukung.',
  qaulanSadidaSuggestion: 'Mohon izin, kabar ini belum ada rujukan resminya. Kita tunggu klarifikasi dulu, ya.',
  references: ['Mafindo (TurnBackHoax.id)', 'Komdigi', 'Kementerian Sosial RI'],
  chain: [
    {
      id: 'n1',
      label: 'Pesan grup WhatsApp',
      detail: 'Majhul: tanpa penulis atau rujukan',
      grade: 'majhul',
      connector: 'solid',
    },
    {
      id: 'n2',
      label: 'Akun video anonim',
      detail: 'Majhul: potongan tanpa konteks',
      grade: 'majhul',
      connector: 'broken',
    },
    {
      id: 'n3',
      label: 'Sumber primer',
      detail: 'Tidak ditemukan',
      grade: 'matruk',
      connector: 'none',
    },
  ],
  createdAt: new Date().toISOString(),
};

export const DEFAULT_CLAIM_KRIPTO: ClaimAnalysis = {
  id: 'kripto-halal-100',
  title: 'Video tokoh agama: investasi kripto halal',
  rawInput: 'Video tokoh agama: investasi kripto halal, untung 100% tiap hari!',
  mode: 'teks',
  status: 'munqathi',
  statusLabel: 'Hoaks / rekayasa AI',
  confidence: 96,
  summary: 'Keyakinan 96%. Terindikasi kloning suara.',
  naqdMatan: 'Menjanjikan imbal hasil tetap 100% per hari dan memakai suara tokoh tanpa kanal resmi.',
  qaulanSadidaSuggestion: 'Izin mengingatkan, video tersebut terindikasi rekayasa suara AI dan belum ada fatwa resmi yang mendukung.',
  references: ['Mafindo', 'Komdigi', 'Fatwa MUI No. 24 Tahun 2017'],
  chain: [
    {
      id: 'k1',
      label: 'Pesan terusan berkali-kali',
      detail: 'Majhul: pengirim awal tidak diketahui',
      grade: 'majhul',
      connector: 'solid',
    },
    {
      id: 'k2',
      label: 'Klip audio/video tanpa kanal resmi',
      detail: 'Matruk: terindikasi kloning suara AI',
      grade: 'matruk',
      connector: 'broken',
    },
    {
      id: 'k3',
      label: 'Klarifikasi resmi tokoh / MUI',
      detail: 'Tidak ditemukan',
      grade: 'matruk',
      connector: 'none',
    },
  ],
  createdAt: new Date().toISOString(),
};

export const RADAR_ALERTS: RadarAlert[] = [
  {
    id: 'r-banjar',
    region: 'Banjar',
    quote: '“Banyu pasang naik malam ini”',
    description: 'Banjar. Rekaman lama disebar ulang.',
    severity: 'high',
    pinX: 145,
    pinY: 55,
  },
  {
    id: 'r-jawa',
    region: 'Jawa',
    quote: '“Undian berhadiah KTP digital”',
    description: 'Jawa. Tanpa rujukan resmi.',
    severity: 'medium',
    pinX: 95,
    pinY: 104,
  },
  {
    id: 'r-sunda',
    region: 'Sunda',
    quote: '“Jalan ambles di Garut”',
    description: 'Sunda. Peristiwa tahun 2022.',
    severity: 'low',
    pinX: 130,
    pinY: 108,
  },
];

export const MADRASAH_CASES: MadrasahCase[] = [
  {
    id: 'case-1',
    caseNumber: 1,
    durationLabel: 'Kasus 1 dari 3, sekitar 2 menit',
    title: 'Tautan bantuan sosial mendadak',
    verseOrHadith: '“Cukuplah seseorang dikatakan berdusta apabila ia menceritakan segala apa yang ia dengar.” (HR. Muslim)',
    scenario: 'Pesan berantai menawarkan dana bantuan pemerintah dengan syarat mengisi NIK dan PIN ATM di tautan tak dikenal.',
    options: [
      {
        label: 'Langsung isi dan sebar',
        isCorrect: false,
        feedback: 'Hati-hati. Tautan tidak resmi berisiko phishing dan pencurian data pribadi.',
        xp: 0,
      },
      {
        label: 'Verifikasi ke situs resmi',
        isCorrect: true,
        feedback: 'Tepat. Selalu periksa domain resmi pemerintah (.go.id) sebelum membagikan. +25 XP',
        xp: 25,
      },
    ],
  },
  {
    id: 'case-2',
    caseNumber: 2,
    durationLabel: 'Kasus 2 dari 3, sekitar 3 menit',
    title: 'Haditsul Ifki di zaman deepfake',
    verseOrHadith: 'Kabar bohong berpindah dari mulut ke mulut dan dianggap remeh, padahal besar di sisi Allah (QS. An-Nur: 15).',
    scenario: 'Video tokoh meminta donasi darurat ke rekening pribadi.',
    options: [
      {
        label: 'Langsung sebar',
        isCorrect: false,
        feedback: 'Kurang tepat. Video tokoh mudah dimanipulasi AI; pastikan cek kanal resminya terlebih dahulu.',
        xp: 0,
      },
      {
        label: 'Cek sanad dulu',
        isCorrect: true,
        feedback: 'Tepat. Anda memutus satu rantai kabar tanpa sumber. +25 XP',
        xp: 25,
      },
    ],
  },
  {
    id: 'case-3',
    caseNumber: 3,
    durationLabel: 'Kasus 3 dari 3, sekitar 2 menit',
    title: 'Menjaga lisan di grup keluarga',
    verseOrHadith: '“Wahai orang-orang yang beriman! Bertakwalah kamu kepada Allah dan ucapkanlah perkataan yang benar (qaulan sadida).” (QS. Al-Ahzab: 70)',
    scenario: 'Ada kerabat senior membagikan kabar yang keliru dengan niat baik agar semua waspada.',
    options: [
      {
        label: 'Tegur keras di depan grup',
        isCorrect: false,
        feedback: 'Kurang bijak. Teguran keras dapat melukai perasaan dan memicu perdebatan.',
        xp: 0,
      },
      {
        label: 'Sampaikan klarifikasi santun',
        isCorrect: true,
        feedback: 'Tepat. Tabayyun yang disertai adab menjaga ukhuwah tetap utuh. +25 XP',
        xp: 25,
      },
    ],
  },
];
