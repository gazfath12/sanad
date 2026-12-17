import React, { useState } from 'react';
import { MushafIllustration } from '../components/Icons';
import { useSanad } from '../context/SanadContext';

export const SplashScreen: React.FC = () => {
  const { navigate, profile, updateProfile } = useSanad();
  const [showLogin, setShowLogin] = useState(false);
  const [name, setName] = useState(profile.name);
  const [role, setRole] = useState(profile.role);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      updateProfile({ name: name.trim(), role: role.trim() || 'Penjaga Sanad' });
    }
    setShowLogin(false);
    navigate('beranda');
  };

  return (
    <div className="flex-1 flex flex-col bg-white px-[18px] py-[10px] gap-2.5 overflow-y-auto">
      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center">
        <MushafIllustration />
        <h1 className="m-0 text-[38px] font-bold text-[#245C2E] leading-tight">SANAD</h1>
        <p className="m-0 text-[14px] leading-[1.4] text-[#245C2E]">
          Sistem Analisis Narasi dan Adab Digital
        </p>
        <p dir="rtl" lang="ar" className="m-0 font-arabic text-[30px] leading-[1.7] text-[#245C2E]">
          الْإِسْنَادُ مِنَ الدِّينِ
        </p>
        <p className="m-0 text-[13px] leading-[1.4] text-[#4A5A4E]">
          “Sanad adalah bagian dari agama.”
          <br />
          Abdullah bin al-Mubarak
        </p>
        <p className="m-0 text-[17px] leading-[1.4] text-[#17281B]">
          Telusuri sanadnya, jaga adabnya.
        </p>
      </div>

      <button
        type="button"
        onClick={() => navigate('beranda')}
        className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-[#245C2E] text-white font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#1e4d26] active:scale-[0.99] transition"
      >
        Mulai tabayyun
      </button>
      <button
        type="button"
        onClick={() => setShowLogin(true)}
        className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-white text-[#245C2E] font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#E8F5EA] active:scale-[0.99] transition"
      >
        Masuk
      </button>

      {showLogin && (
        <div className="fixed inset-0 z-50 bg-[#1B3A22]/70 flex items-center justify-center p-4">
          <form
            onSubmit={handleLoginSubmit}
            className="w-full max-w-[354px] bg-white border border-[#CFE3D2] rounded-3xl p-5 flex flex-col gap-3 shadow-lg"
          >
            <h2 className="m-0 text-[18px] font-semibold text-[#245C2E]">Masuk Penjaga Sanad</h2>
            <p className="m-0 text-[12px] text-[#4A5A4E]">
              Data disimpan lokal di perangkat Anda (Zero-chat-storage).
            </p>
            <label className="flex flex-col gap-1 text-[12px] font-semibold text-[#17281B]">
              Nama Lengkap
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="min-h-10 rounded-xl border border-[#7A9A80] px-3 text-[13px] font-normal"
              />
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-semibold text-[#17281B]">
              Komunitas / Afiliasi
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="min-h-10 rounded-xl border border-[#7A9A80] px-3 text-[13px] font-normal"
              />
            </label>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowLogin(false)}
                className="flex-1 min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-white text-[#245C2E] font-semibold text-[13px] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-[#245C2E] text-white font-semibold text-[13px] cursor-pointer"
              >
                Simpan & Masuk
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
