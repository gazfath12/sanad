import React, { useEffect, useState } from 'react';
import { useSanad } from '../context/SanadContext';

export const RemAdabModal: React.FC = () => {
  const { remAdabOpen, closeRemAdab, activeClaim, privacy, recordHoaxStopped } = useSanad();
  const [secondsLeft, setSecondsLeft] = useState(privacy.remAdabSeconds);
  const [checks, setChecks] = useState([false, false, false]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!remAdabOpen) return;
    setSecondsLeft(privacy.remAdabSeconds);
    setChecks([false, false, false]);
    setCopied(false);

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [remAdabOpen, privacy.remAdabSeconds]);

  if (!remAdabOpen) return null;

  const toggleCheck = (idx: number) => {
    setChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const handleCancelShare = () => {
    recordHoaxStopped();
    closeRemAdab();
  };

  const handleCopyPolite = async () => {
    try {
      await navigator.clipboard.writeText(activeClaim.qaulanSadidaSuggestion);
      setCopied(true);
    } catch {
      setCopied(true);
    }
  };

  const handleContinueShare = async () => {
    const shareText = `${activeClaim.qaulanSadidaSuggestion}\n\n[Diperiksa via SANAD: ${activeClaim.statusLabel}]`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'SANAD Tabayyun', text: shareText });
      } else {
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
      }
    } catch {
      // User cancelled share sheet
    } finally {
      closeRemAdab();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rem Adab"
      className="absolute inset-0 z-50 flex flex-col justify-end bg-[#1B3A22] px-[18px] py-[10px]"
    >
      <div className="bg-white border border-[#CFE3D2] rounded-[28px] px-[13px] py-3.5 flex flex-col gap-1.5 text-center shadow-2xl">
        <div className="self-center w-[66px] h-[66px] rounded-full border-[5px] border-[#C99A3C] flex items-center justify-center text-[22px] font-semibold text-[#17281B]">
          {secondsLeft}
        </div>
        <h2 className="m-0 text-[20px] font-bold leading-[1.3] text-[#245C2E]">
          Rem Adab: tahan sebentar
        </h2>
        <p className="m-0 text-[13px] leading-[1.4] text-[#4A5A4E]">
          Pesan ini berstatus {activeClaim.statusLabel}.
        </p>
        <p dir="rtl" lang="ar" className="m-0 font-arabic text-[28px] leading-[1.7] text-[#245C2E]">
          فَتَبَيَّنُوا
        </p>

        {[
          'Apakah sumber aslinya jelas?',
          'Apakah kabar ini membawa manfaat?',
          'Apakah kalimatnya bebas dari menyakiti?',
        ].map((question, idx) => (
          <label
            key={question}
            className="flex gap-2.5 items-center min-h-9 text-[13px] text-left cursor-pointer"
          >
            <input
              type="checkbox"
              checked={checks[idx]}
              onChange={() => toggleCheck(idx)}
              className="w-5 h-5 shrink-0 accent-[#245C2E]"
            />
            <span>{question}</span>
          </label>
        ))}

        <div className="bg-[#E8F5EA] border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1">
          <p className="m-0 text-[13px] leading-[1.4] text-[#17281B]">
            Saran qaulan sadida: “{activeClaim.qaulanSadidaSuggestion}”
          </p>
        </div>

        <button
          type="button"
          onClick={handleCancelShare}
          className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-[#245C2E] text-white font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#1e4d26] transition"
        >
          Batalkan sebar
        </button>
        <button
          type="button"
          onClick={handleCopyPolite}
          className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-white text-[#245C2E] font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#E8F5EA] transition"
        >
          {copied ? 'Kalimat santun disalin ✓' : 'Perhalus kalimat'}
        </button>
        <button
          type="button"
          disabled={secondsLeft > 0}
          onClick={handleContinueShare}
          className={`min-h-11 border-0 bg-transparent text-[12px] underline cursor-pointer ${
            secondsLeft > 0 ? 'text-[#9aa59d] cursor-not-allowed' : 'text-[#5A665D]'
          }`}
        >
          {secondsLeft > 0 ? `Tetap bagikan (${secondsLeft}d)` : 'Tetap bagikan'}
        </button>
      </div>
    </div>
  );
};
