import React from 'react';
import { useSanad } from '../context/SanadContext';

interface PageHeaderProps {
  title: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title }) => {
  const { goBack } = useSanad();

  return (
    <header className="flex items-center px-4 pt-4 pb-1 gap-2 shrink-0">
      <button
        type="button"
        onClick={goBack}
        aria-label="Kembali"
        className="w-11 h-11 rounded-xl bg-[#E8F5EA] text-[#245C2E] text-2xl flex items-center justify-center cursor-pointer hover:bg-[#d7ecd9] active:scale-95 transition"
      >
        ‹
      </button>
      <h1 className="mx-auto px-[22px] py-1.5 rounded-full bg-[#E8F5EA] text-[16px] font-semibold text-[#245C2E]">
        {title}
      </h1>
      <span className="w-11" />
    </header>
  );
};
