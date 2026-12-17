import React, { useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { MushafIllustration } from '../components/Icons';
import { PageHeader } from '../components/PageHeader';
import { useSanad } from '../context/SanadContext';
import { MADRASAH_CASES } from '../data/mockSanadData';

export const MadrasahScreen: React.FC = () => {
  const { completeMadrasahCase } = useSanad();
  const [caseIndex, setCaseIndex] = useState(1);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(1);

  const current = MADRASAH_CASES[caseIndex] ?? MADRASAH_CASES[0];
  const selectedOption = selectedIdx !== null ? current.options[selectedIdx] : null;

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    const opt = current.options[idx];
    if (opt?.isCorrect) {
      completeMadrasahCase(current.id, opt.xp);
    }
  };

  const handleNextCase = () => {
    setCaseIndex((prev) => (prev + 1) % MADRASAH_CASES.length);
    setSelectedIdx(null);
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      <PageHeader title="Madrasah Tabayyun" />

      <main className="flex-1 px-[18px] py-2.5 flex flex-col gap-[9px] overflow-y-auto sanad-scroll">
        <div className="flex justify-center">
          <div className="scale-[0.6] -my-10">
            <MushafIllustration />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">{current.durationLabel}</p>
          <button
            type="button"
            onClick={handleNextCase}
            className="text-[12px] font-semibold text-[#245C2E] underline bg-transparent border-0 cursor-pointer"
          >
            Kasus berikutnya ›
          </button>
        </div>

        <div className="bg-[#E8F5EA] border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">{current.title}</h2>
          <p className="m-0 text-[13px] leading-[1.4] text-[#4A5A4E]">{current.verseOrHadith}</p>
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">
            Apa langkah Anda?
          </h2>
          <p className="m-0 text-[13px] leading-[1.4] text-[#17281B]">{current.scenario}</p>

          {current.options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`min-h-11 rounded-full border-[1.5px] border-[#245C2E] font-semibold text-[14px] px-3.5 cursor-pointer transition ${
                  isSelected ? 'bg-[#245C2E] text-white' : 'bg-white text-[#245C2E] hover:bg-[#E8F5EA]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {selectedOption && (
          <div
            className={`${
              selectedOption.isCorrect ? 'bg-[#E8F5EA]' : 'bg-[#FDECEA]'
            } border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5`}
          >
            <p
              className={`m-0 text-[13px] leading-[1.4] ${
                selectedOption.isCorrect ? 'text-[#245C2E]' : 'text-[#A52A20]'
              }`}
            >
              {selectedOption.feedback}
            </p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};
