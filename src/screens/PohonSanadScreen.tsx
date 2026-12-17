import React, { useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { PageHeader } from '../components/PageHeader';
import { useSanad } from '../context/SanadContext';
import type { SanadGrade } from '../types/sanad';

const GRADE_BADGE_BG: Record<SanadGrade, string> = {
  tsiqah: 'bg-[#245C2E]',
  majhul: 'bg-[#85601A]',
  matruk: 'bg-[#A52A20]',
};

export const PohonSanadScreen: React.FC = () => {
  const { activeClaim, openRemAdab } = useSanad();
  const [showEvidence, setShowEvidence] = useState(false);

  const isSafe = activeClaim.status === 'muttashil';
  const bannerBg = isSafe ? 'bg-[#E8F5EA]' : activeClaim.status === 'syubhat' ? 'bg-[#FFF7E6]' : 'bg-[#FDECEA]';
  const bannerTitleColor = isSafe ? 'text-[#245C2E]' : activeClaim.status === 'syubhat' ? 'text-[#85601A]' : 'text-[#A52A20]';

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      <PageHeader title="Pohon Sanad" />

      <main className="flex-1 px-[18px] py-2.5 flex flex-col gap-[9px] overflow-y-auto sanad-scroll">
        <div className={`${bannerBg} border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5`}>
          <h2 className={`m-0 text-[18px] font-bold leading-[1.3] ${bannerTitleColor}`}>
            {activeClaim.statusLabel}
          </h2>
          <p className="m-0 text-[13px] leading-[1.4] text-[#4A5A4E]">{activeClaim.summary}</p>
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          {activeClaim.chain.map((node, index) => (
            <React.Fragment key={node.id}>
              <div className="flex gap-[11px] items-center">
                <span
                  className={`w-[34px] h-[34px] shrink-0 rounded-full ${GRADE_BADGE_BG[node.grade]} text-white flex items-center justify-center text-[13px] font-semibold`}
                >
                  {node.grade === 'matruk' ? '✕' : index + 1}
                </span>
                <div>
                  <h3 className="m-0 text-[13px] font-bold leading-[1.3] text-[#17281B]">{node.label}</h3>
                  <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">{node.detail}</p>
                </div>
              </div>
              {node.connector === 'solid' && (
                <div className="h-[18px] ml-4 border-l-2 border-[#245C2E]" />
              )}
              {node.connector === 'broken' && (
                <div className="h-5 ml-4 border-l-[3px] border-dashed border-[#A52A20]" />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="bg-[#E8F5EA] border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">Jarh wa ta’dil digital</h2>
          <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">
            <b>Tsiqah</b>: sumber resmi dan pers terverifikasi
            <br />
            <b>Majhul</b>: anonim, tanpa rujukan
            <br />
            <b>Matruk</b>: berulang menyebar disinformasi
          </p>
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">Naqd al-matan</h2>
          <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">{activeClaim.naqdMatan}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowEvidence(true)}
          className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-[#245C2E] text-white font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#1e4d26] transition"
        >
          Lihat bukti dan rujukan
        </button>
      </main>

      {showEvidence && (
        <div className="fixed inset-0 z-50 bg-[#1B3A22]/70 flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-[354px] bg-white border border-[#CFE3D2] rounded-3xl p-4 flex flex-col gap-3 shadow-xl">
            <h2 className="m-0 text-[17px] font-bold text-[#245C2E]">Bukti &amp; Rujukan Mitra</h2>
            <p className="m-0 text-[12px] text-[#4A5A4E]">
              Klaim: <span className="font-semibold text-[#17281B]">{activeClaim.title}</span>
            </p>
            <ul className="m-0 pl-5 text-[13px] text-[#17281B] flex flex-col gap-1">
              {activeClaim.references.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowEvidence(false);
                  openRemAdab();
                }}
                className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-[#245C2E] text-white font-semibold text-[13px] cursor-pointer"
              >
                Uji Teruskan (Picu Rem Adab)
              </button>
              <button
                type="button"
                onClick={() => setShowEvidence(false)}
                className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-white text-[#245C2E] font-semibold text-[13px] cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};
