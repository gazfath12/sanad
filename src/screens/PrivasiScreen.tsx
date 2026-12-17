import React, { useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { SanadTreeIcon } from '../components/Icons';
import { PageHeader } from '../components/PageHeader';
import { useSanad } from '../context/SanadContext';

export const PrivasiScreen: React.FC = () => {
  const { privacy, updatePrivacy, clearVerificationCache } = useSanad();
  const [cleared, setCleared] = useState(false);

  const handleClear = () => {
    clearVerificationCache();
    setCleared(true);
    window.setTimeout(() => setCleared(false), 2500);
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      <PageHeader title="Privasi" />

      <main className="flex-1 px-[18px] py-2.5 flex flex-col gap-[9px] overflow-y-auto sanad-scroll">
        <div className="bg-[#E8F5EA] border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">
            Zero-chat-storage aktif
          </h2>
          <p className="m-0 text-[13px] leading-[1.4] text-[#4A5A4E]">
            SANAD hanya memeriksa teks saat Anda mengetuk teruskan atau memintanya. Percakapan pribadi tidak disimpan.
          </p>
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <label className="flex justify-between items-center min-h-8 text-[14px] font-semibold cursor-pointer">
            <span>Anonimkan pengirim</span>
            <input
              type="checkbox"
              checked={privacy.anonymizeSender}
              onChange={(e) => updatePrivacy({ anonymizeSender: e.target.checked })}
              className="w-[22px] h-[22px] accent-[#245C2E]"
            />
          </label>
          <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">
            Nomor dan nama kontak disamarkan.
          </p>
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <label htmlFor="jeda-rem-adab" className="text-[14px] font-semibold">
            Jeda Rem Adab: {privacy.remAdabSeconds} detik
          </label>
          <input
            id="jeda-rem-adab"
            type="range"
            min={3}
            max={10}
            value={privacy.remAdabSeconds}
            onChange={(e) => updatePrivacy({ remAdabSeconds: Number(e.target.value) })}
            className="h-9 accent-[#245C2E] cursor-pointer"
          />
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <label className="flex justify-between items-center min-h-8 text-[14px] font-semibold cursor-pointer">
            <span>Hanya konten berisiko tinggi</span>
            <input
              type="checkbox"
              checked={privacy.highRiskOnly}
              onChange={(e) => updatePrivacy({ highRiskOnly: e.target.checked })}
              className="w-[22px] h-[22px] accent-[#245C2E]"
            />
          </label>
          <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">
            Mencegah peringatan terlalu sering.
          </p>
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex items-center gap-[11px]">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-[#E8F5EA] flex items-center justify-center">
            <SanadTreeIcon size={22} />
          </div>
          <div>
            <h2 className="m-0 text-[14px] font-bold leading-[1.3] text-[#17281B]">
              Data mitra terhubung
            </h2>
            <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">
              Mafindo, CekFakta.com, Komdigi
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px]">
          <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">
            Dirancang mengikuti UU Pelindungan Data Pribadi.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClear}
          className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-white text-[#245C2E] font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#E8F5EA] transition"
        >
          {cleared ? 'Cache verifikasi dihapus ✓' : 'Hapus cache verifikasi'}
        </button>
      </main>

      <BottomNav activeOverride="profil" />
    </div>
  );
};
