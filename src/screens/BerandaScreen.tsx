import React from 'react';
import { BottomNav } from '../components/BottomNav';
import {
  BookOpenIcon,
  BotChatIcon,
  MosqueSilhouette,
  RadarPinIcon,
  SanadTreeIcon,
  SearchCheckIcon,
  ShieldPauseIcon,
} from '../components/Icons';
import { useSanad } from '../context/SanadContext';
import { DEFAULT_CLAIM_BANSOS } from '../data/mockSanadData';

export const BerandaScreen: React.FC = () => {
  const { navigate, openRemAdab, profile, setActiveClaim } = useSanad();

  const shortcuts = [
    { label: 'Periksa klaim', icon: <SearchCheckIcon size={30} />, action: () => navigate('periksa') },
    { label: 'Pohon Sanad', icon: <SanadTreeIcon size={30} />, action: () => navigate('pohon-sanad') },
    { label: 'Rem Adab', icon: <ShieldPauseIcon size={30} />, action: openRemAdab },
    { label: 'Radar daerah', icon: <RadarPinIcon size={30} />, action: () => navigate('radar') },
    { label: 'Bot WhatsApp', icon: <BotChatIcon size={30} />, action: () => navigate('chatbot') },
    { label: 'Madrasah', icon: <BookOpenIcon size={30} />, action: () => navigate('madrasah') },
  ];

  const handleOpenTrending = () => {
    setActiveClaim(DEFAULT_CLAIM_BANSOS);
    navigate('pohon-sanad');
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      <header className="px-5 pt-[18px] pb-0 shrink-0">
        <p className="m-0 text-[13px] leading-[1.4] text-[#245C2E]">Assalamu’alaikum</p>
        <h1 className="m-0 text-[20px] font-bold text-[#17281B]">Penjaga Sanad</h1>
      </header>

      <main className="flex-1 px-[18px] py-2.5 flex flex-col gap-[9px] overflow-y-auto sanad-scroll">
        <div className="bg-[#245C2E] rounded-[20px] pt-3.5 px-3.5 pb-0 text-center shrink-0">
          <p dir="rtl" lang="ar" className="m-0 font-arabic text-[34px] leading-[1.7] text-white">
            فَتَبَيَّنُوا
          </p>
          <p className="m-0 text-[12px] leading-[1.4] text-white">
            Telitilah kebenarannya. QS. Al-Hujurat: 6
          </p>
          <MosqueSilhouette />
        </div>

        <div className="grid grid-cols-3 gap-[9px]">
          {shortcuts.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="h-[92px] border border-[#CFE3D2] rounded-2xl bg-white flex flex-col items-center justify-center gap-[7px] text-[12px] text-[#17281B] cursor-pointer hover:bg-[#f4faf5] active:scale-[0.98] transition"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="bg-[#E8F5EA] border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">
            Skor adab digital: {profile.adabScore} dari 100
          </h2>
          <p className="m-0 text-[13px] leading-[1.4] text-[#4A5A4E]">
            {profile.monthlyChecked} kabar diperiksa bulan ini
          </p>
        </div>

        <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">Ramai hari ini</h2>

        <button
          type="button"
          onClick={handleOpenTrending}
          className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex items-center gap-[11px] text-left cursor-pointer hover:bg-[#fff9f8] active:scale-[0.99] transition"
        >
          <div className="w-10 h-10 shrink-0 rounded-xl bg-[#E8F5EA] flex items-center justify-center">
            <SearchCheckIcon size={22} stroke="#A52A20" />
          </div>
          <div>
            <h3 className="m-0 text-[14px] font-bold leading-[1.3] text-[#A52A20]">
              Tautan bansos tahap akhir
            </h3>
            <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">
              Hoaks, 1.420 laporan
            </p>
          </div>
        </button>
      </main>

      <BottomNav />
    </div>
  );
};
