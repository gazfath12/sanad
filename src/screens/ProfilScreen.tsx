import React, { useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { UserIcon } from '../components/Icons';
import { PageHeader } from '../components/PageHeader';
import { useSanad } from '../context/SanadContext';

export const ProfilScreen: React.FC = () => {
  const { profile, navigate } = useSanad();
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadCertificate = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
      <rect width="800" height="520" fill="#FFFDF4" rx="24"/>
      <rect x="20" y="20" width="760" height="480" fill="none" stroke="#C99A3C" stroke-width="4" rx="18"/>
      <text x="400" y="95" text-anchor="middle" font-family="serif" font-size="44" fill="#85601A">أَمَانَة</text>
      <text x="400" y="150" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="bold" fill="#245C2E">SERTIFIKAT LITERASI DIGITAL SANAD</text>
      <text x="400" y="210" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#4A5A4E">Diberikan kepada:</text>
      <text x="400" y="260" text-anchor="middle" font-family="sans-serif" font-size="32" font-weight="bold" fill="#17281B">${profile.name}</text>
      <text x="400" y="300" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#4A5A4E">${profile.role}</text>
      <text x="400" y="365" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#245C2E">Telah menuntaskan 5 modul Madrasah Tabayyun (${profile.xp} XP)</text>
      <text x="400" y="425" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#5A665D">SANAD — Sistem Analisis Narasi dan Adab Digital</text>
    </svg>`;

    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Sertifikat-SANAD-${profile.name.replace(/\s+/g, '-')}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      <PageHeader title="Profil" />

      <main className="flex-1 px-[18px] py-2.5 flex flex-col gap-[9px] overflow-y-auto sanad-scroll">
        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex items-center gap-[11px]">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-[#E8F5EA] flex items-center justify-center">
            <UserIcon size={22} />
          </div>
          <div>
            <h2 className="m-0 text-[14px] font-bold leading-[1.3] text-[#17281B]">{profile.name}</h2>
            <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">{profile.role}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[9px]">
          <div className="bg-[#E8F5EA] border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5 text-center">
            <h2 className="m-0 text-[28px] font-bold leading-[1.3] text-[#245C2E]">
              {profile.hoaxStopped}
            </h2>
            <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">hoaks dihentikan</p>
          </div>
          <div className="bg-[#E8F5EA] border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5 text-center">
            <h2 className="m-0 text-[28px] font-bold leading-[1.3] text-[#245C2E]">
              {profile.totalTabayyun}
            </h2>
            <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">klaim ditabayyun</p>
          </div>
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">
            Istiqamah tabayyun: {profile.streakDays} hari
          </h2>
          <p className="m-0 text-[13px] leading-[1.4] text-[#4A5A4E]">Memeriksa sebelum berbagi</p>
        </div>

        <div className="bg-white border-2 border-[#C99A3C] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5 text-center">
          <p dir="rtl" lang="ar" className="m-0 font-arabic text-[34px] leading-[1.7] text-[#85601A]">
            أَمَانَة
          </p>
          <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">
            Sertifikat literasi digital
          </h2>
          <p className="m-0 text-[13px] leading-[1.4] text-[#4A5A4E]">
            5 modul Madrasah Tabayyun tuntas
          </p>
          <button
            type="button"
            onClick={handleDownloadCertificate}
            className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-[#245C2E] text-white font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#1e4d26] transition"
          >
            {downloaded ? 'Sertifikat diunduh ✓' : 'Unduh sertifikat'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate('privasi')}
          className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-white text-[#245C2E] font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#E8F5EA] transition"
        >
          Keamanan dan privasi
        </button>
      </main>

      <BottomNav />
    </div>
  );
};
