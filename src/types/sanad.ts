export type ScreenId =
  | 'splash'
  | 'beranda'
  | 'periksa'
  | 'pohon-sanad'
  | 'chatbot'
  | 'radar'
  | 'madrasah'
  | 'profil'
  | 'privasi';

export type InputMode = 'teks' | 'url' | 'gambar' | 'audio';

export type SanadGrade = 'tsiqah' | 'majhul' | 'matruk';

export type ClaimStatus = 'munqathi' | 'muttashil' | 'syubhat';

export interface SanadNode {
  id: string;
  label: string;
  detail: string;
  grade: SanadGrade;
  connector: 'solid' | 'broken' | 'none';
}

export interface ClaimAnalysis {
  id: string;
  title: string;
  rawInput: string;
  mode: InputMode;
  status: ClaimStatus;
  statusLabel: string;
  confidence: number;
  summary: string;
  naqdMatan: string;
  qaulanSadidaSuggestion: string;
  references: string[];
  chain: SanadNode[];
  createdAt: string;
}

export interface RadarAlert {
  id: string;
  region: 'Banjar' | 'Jawa' | 'Sunda';
  quote: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  pinX: number;
  pinY: number;
  claimId?: string;
}

export interface MadrasahCase {
  id: string;
  caseNumber: number;
  durationLabel: string;
  title: string;
  verseOrHadith: string;
  scenario: string;
  options: {
    label: string;
    isCorrect: boolean;
    feedback: string;
    xp: number;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text?: string;
  forwarded?: boolean;
  analysis?: ClaimAnalysis;
}

export interface PrivacySettings {
  anonymizeSender: boolean;
  highRiskOnly: boolean;
  remAdabSeconds: number;
}

export interface UserProfile {
  name: string;
  role: string;
  adabScore: number;
  monthlyChecked: number;
  hoaxStopped: number;
  totalTabayyun: number;
  streakDays: number;
  xp: number;
  completedCases: string[];
}
