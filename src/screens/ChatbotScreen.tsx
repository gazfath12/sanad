import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { useSanad } from '../context/SanadContext';

export const ChatbotScreen: React.FC = () => {
  const { chatMessages, sendChatMessage, setActiveClaim, navigate } = useSanad();
  const [draft, setDraft] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendChatMessage(draft);
    setDraft('');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F3F8F3] overflow-hidden">
      <PageHeader title="SANAD Bot" />

      <main className="flex-1 px-[18px] py-2.5 flex flex-col gap-[9px] overflow-y-auto sanad-scroll">
        {chatMessages.map((msg) => {
          if (msg.sender === 'user') {
            return (
              <div
                key={msg.id}
                className="bg-[#DCF2D8] border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5 self-end max-w-[85%]"
              >
                <p className="m-0 text-[13px] leading-[1.4] text-[#17281B]">
                  {msg.forwarded && (
                    <>
                      <i>Diteruskan berkali-kali</i>
                      <br />
                    </>
                  )}
                  {msg.text}
                </p>
              </div>
            );
          }

          if (msg.analysis) {
            const isSafe = msg.analysis.status === 'muttashil';
            return (
              <div
                key={msg.id}
                className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5"
              >
                <h2
                  className={`m-0 text-[18px] font-bold leading-[1.3] ${
                    isSafe ? 'text-[#245C2E]' : 'text-[#A52A20]'
                  }`}
                >
                  {msg.analysis.statusLabel}
                </h2>
                <p className="m-0 text-[13px] leading-[1.4] text-[#4A5A4E]">
                  {msg.analysis.summary}
                </p>
                <p className="m-0 text-[12px] leading-[1.4] text-[#4A5A4E]">
                  Rujukan: {msg.analysis.references.join(', ')}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (msg.analysis) {
                      setActiveClaim(msg.analysis);
                      navigate('pohon-sanad');
                    }
                  }}
                  className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-white text-[#245C2E] font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#E8F5EA] transition"
                >
                  Lihat Pohon Sanad
                </button>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className="bg-white border border-[#CFE3D2] rounded-2xl px-[13px] py-[11px] flex flex-col gap-1.5 max-w-[85%]"
            >
              <p className="m-0 text-[13px] leading-[1.4] text-[#17281B]">{msg.text}</p>
            </div>
          );
        })}

        <div className="flex-1" />

        <form onSubmit={handleSend} className="flex gap-2 pt-1 shrink-0">
          <input
            aria-label="Ketik pesan"
            placeholder="Ketik pesan"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="flex-1 min-w-0 min-h-11 border border-[#7A9A80] rounded-full px-3.5 bg-white text-[13px] focus:outline-none focus:border-[#245C2E]"
          />
          <button
            type="submit"
            className="min-h-11 rounded-full border-[1.5px] border-[#245C2E] bg-[#245C2E] text-white font-semibold text-[14px] px-3.5 cursor-pointer hover:bg-[#1e4d26] transition"
          >
            Kirim
          </button>
        </form>
      </main>
    </div>
  );
};
