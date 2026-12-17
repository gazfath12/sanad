import React, { useRef, useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { SanadTreeIcon, SearchCheckIcon, ShieldPauseIcon } from '../components/Icons';
import { PageHeader } from '../components/PageHeader';
import { useSanad } from '../context/SanadContext';
import { extractTextFromImage } from '../engine/ocr';
import type { InputMode } from '../types/sanad';

const MODES: { id: InputMode; label: string; placeholder: string }[] = [
  { id: 'teks', label: 'Teks / WA', placeholder: 'Tempel pesan yang meragukan di sini' },
  { id: 'url', label: 'Tautan URL', placeholder: 'Tempel tautan berita atau pesan (https://...)' },
  { id: 'gambar', label: 'Gambar (OCR)', placeholder: 'Unggah tangkapan layar atau ketik teks dari gambar' },
  { id: 'audio', label: 'Audio / video', placeholder: 'Unggah klip atau tulis ringkasan narasi audio/video' },
];

export const PeriksaScreen: React.FC = () => {
  const { runAnalysis, navigate } = useSanad();
  const [mode, setMode] = useState<InputMode>('teks');
  const [input, setInput] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [ocrProgress, setOcrProgress] = useState<number | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentMode = MODES.find((m) => m.id === mode) ?? MODES[0];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setErrorMsg(null);

    if (file.type.startsWith('image/')) {
      try {
        setOcrProgress(0);
        const extracted = await extractTextFromImage(file, setOcrProgress);
        if (extracted) {
          setInput((prev) => (prev ? `${prev}\n${extracted}` : extracted));
        } else {
          setErrorMsg('Teks pada gambar tidak terbaca jelas. Anda dapat mengetiknya manual.');
        }
      } catch {
        setErrorMsg('Gagal memproses OCR gambar di browser.');
      } finally {
        setOcrProgress(null);
      }
    } else if (!input.trim()) {
      setInput(`Berkas diunggah: ${file.name}`);
    }
  };

  const handleAnalyze = async () => {
    if (!input.trim()) {
      setErrorMsg('Silakan tempel pesan, tautan, atau unggah berkas terlebih dahulu.');
      return;
    }
    setErrorMsg(null);
    setAnalyzing(true);
    try {
      await runAnalysis(input, mode);
      navigate('pohon-sanad');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      <PageHeader title="Periksa Klaim" />

      <main className="flex-1 px-[18px] py-2.5 flex flex-col gap-[9px] overflow-y-auto sanad-scroll">
        <div className="grid grid-cols-2 gap-2">
          {MODES.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`min-h-11 rounded-full border-[1.5px] border-[#245C2E] font-semibold text-[14px] px-3.5 cursor-pointer transition ${
                  active ? 'bg-[#245C2E] text-white' : 'bg-white text-[#245C2E] hover:bg-[#E8F5EA]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5">
          <textarea
            aria-label="Isi pesan"
            rows={5}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={currentMode.placeholder}
            className="border border-dashed border-[#7A9A80] rounded-xl p-2.5 text-[13px] text-[#17281B] resize-none focus:outline-none focus:border-[#245C2E]"
          />

          <input
            ref={fileInputRef}
            type="file"
            accept={mode === 'gambar' ? 'image/*' : mode === 'audio' ? 'audio/*,video/*' : 'image/*,.txt'}
            onChange={handleFileChange}
            className="hidden"
          />

          {fileName && (
            <p className="m-0 text-[11px] text-[#245C2E]">
              Berkas: <span className="font-semibold">{fileName}</span>
            </p>
          )}
          {ocrProgress !== null && (
            <p className="m-0 text-[11px] text-[#85601A]">Membaca teks gambar (OCR): {ocrProgress}%</p>
          )}
          {errorMsg && <p className="m-0 text-[12px] text-[#A52A20]">{errorMsg}</p>}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-white text-[#245C2E] font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#E8F5EA] transition"
          >
            Unggah berkas
          </button>
          <button
            type="button"
            disabled={analyzing}
            onClick={handleAnalyze}
            className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-[#245C2E] text-white font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#1e4d26] disabled:opacity-60 transition"
          >
            {analyzing ? 'Melacak sanad...' : 'Lacak sanad'}
          </button>
        </div>

        <h2 className="m-0 text-[15px] font-bold leading-[1.3] text-[#17281B]">Tiga mesin analisis</h2>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex items-center gap-[11px]">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-[#E8F5EA] flex items-center justify-center">
            <SanadTreeIcon size={22} />
          </div>
          <div>
            <h3 className="m-0 text-[14px] font-bold leading-[1.3] text-[#17281B]">Naqd al-Sanad</h3>
            <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">Melacak sumber dan reputasinya</p>
          </div>
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex items-center gap-[11px]">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-[#E8F5EA] flex items-center justify-center">
            <SearchCheckIcon size={22} />
          </div>
          <div>
            <h3 className="m-0 text-[14px] font-bold leading-[1.3] text-[#17281B]">Naqd al-Matan</h3>
            <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">Cek isi dan indikasi deepfake</p>
          </div>
        </div>

        <div className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex items-center gap-[11px]">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-[#E8F5EA] flex items-center justify-center">
            <ShieldPauseIcon size={22} />
          </div>
          <div>
            <h3 className="m-0 text-[14px] font-bold leading-[1.3] text-[#17281B]">Qaulan Sadida</h3>
            <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">Deteksi kebencian, saran santun</p>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};
