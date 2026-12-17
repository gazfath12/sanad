import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  ChatMessage,
  ClaimAnalysis,
  InputMode,
  PrivacySettings,
  ScreenId,
  UserProfile,
} from '../types/sanad';
import { DEFAULT_CLAIM_BANSOS, DEFAULT_CLAIM_KRIPTO } from '../data/mockSanadData';
import { analyzeClaimAsync } from '../engine/analyzer';

const STORAGE_KEY = 'sanad_app_state_v1';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Arridho Nur Huda',
  role: 'Penjaga Sanad Kampus, Polines',
  adabScore: 92,
  monthlyChecked: 14,
  hoaxStopped: 42,
  totalTabayyun: 128,
  streakDays: 14,
  xp: 125,
  completedCases: [],
};

const DEFAULT_PRIVACY: PrivacySettings = {
  anonymizeSender: true,
  highRiskOnly: true,
  remAdabSeconds: 10,
};

const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'bot',
    text: 'Assalamu’alaikum. Teruskan pesan, tautan, gambar, atau suara yang meragukan.',
  },
  {
    id: 'm2',
    sender: 'user',
    forwarded: true,
    text: '“Video tokoh agama: investasi kripto halal, untung 100% tiap hari!”',
  },
  {
    id: 'm3',
    sender: 'bot',
    analysis: DEFAULT_CLAIM_KRIPTO,
  },
];

interface SanadContextValue {
  screen: ScreenId;
  navigate: (to: ScreenId) => void;
  goBack: () => void;
  activeClaim: ClaimAnalysis;
  setActiveClaim: (claim: ClaimAnalysis) => void;
  runAnalysis: (input: string, mode: InputMode) => Promise<ClaimAnalysis>;
  remAdabOpen: boolean;
  openRemAdab: () => void;
  closeRemAdab: () => void;
  recordHoaxStopped: () => void;
  profile: UserProfile;
  updateProfile: (partial: Partial<UserProfile>) => void;
  completeMadrasahCase: (caseId: string, xpEarned: number) => void;
  privacy: PrivacySettings;
  updatePrivacy: (partial: Partial<PrivacySettings>) => void;
  clearVerificationCache: () => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;
}

const SanadContext = createContext<SanadContextValue | null>(null);

export const SanadProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [history, setHistory] = useState<ScreenId[]>(['splash']);
  const [activeClaim, setActiveClaim] = useState<ClaimAnalysis>(DEFAULT_CLAIM_BANSOS);
  const [remAdabOpen, setRemAdabOpen] = useState(false);

  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.profile) return parsed.profile;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROFILE;
  });

  const [privacy, setPrivacy] = useState<PrivacySettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.privacy) return parsed.privacy;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PRIVACY;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, privacy }));
    } catch {
      // ignore quota errors
    }
  }, [profile, privacy]);

  const screen = history[history.length - 1] ?? 'splash';

  const navigate = (to: ScreenId) => {
    setHistory((prev) => {
      if (prev[prev.length - 1] === to) return prev;
      return [...prev, to];
    });
  };

  const goBack = () => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : ['beranda']));
  };

  const runAnalysis = async (input: string, mode: InputMode): Promise<ClaimAnalysis> => {
    const result = await analyzeClaimAsync(input, mode);
    setActiveClaim(result);
    setProfile((prev) => ({
      ...prev,
      monthlyChecked: prev.monthlyChecked + 1,
      totalTabayyun: prev.totalTabayyun + 1,
    }));
    return result;
  };

  const recordHoaxStopped = () => {
    setProfile((prev) => ({
      ...prev,
      hoaxStopped: prev.hoaxStopped + 1,
      adabScore: Math.min(100, prev.adabScore + 1),
    }));
  };

  const updateProfile = (partial: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...partial }));
  };

  const completeMadrasahCase = (caseId: string, xpEarned: number) => {
    setProfile((prev) => {
      if (prev.completedCases.includes(caseId)) return prev;
      return {
        ...prev,
        xp: prev.xp + xpEarned,
        completedCases: [...prev.completedCases, caseId],
      };
    });
  };

  const updatePrivacy = (partial: Partial<PrivacySettings>) => {
    setPrivacy((prev) => ({ ...prev, ...partial }));
  };

  const clearVerificationCache = () => {
    setActiveClaim(DEFAULT_CLAIM_BANSOS);
    setChatMessages(INITIAL_CHAT);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const sendChatMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      forwarded: true,
      text: trimmed,
    };
    setChatMessages((prev) => [...prev, userMsg]);
    const analysis = await runAnalysis(trimmed, 'teks');
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      analysis,
    };
    setChatMessages((prev) => [...prev, botMsg]);
  };

  return (
    <SanadContext.Provider
      value={{
        screen,
        navigate,
        goBack,
        activeClaim,
        setActiveClaim,
        runAnalysis,
        remAdabOpen,
        openRemAdab: () => setRemAdabOpen(true),
        closeRemAdab: () => setRemAdabOpen(false),
        recordHoaxStopped,
        profile,
        updateProfile,
        completeMadrasahCase,
        privacy,
        updatePrivacy,
        clearVerificationCache,
        chatMessages,
        sendChatMessage,
      }}
    >
      {children}
    </SanadContext.Provider>
  );
};

export function useSanad(): SanadContextValue {
  const ctx = useContext(SanadContext);
  if (!ctx) {
    throw new Error('useSanad must be used inside SanadProvider');
  }
  return ctx;
}
