import { useState } from 'react';
import { Heart, X, Sparkles } from 'lucide-react';
import { LoveAgreement } from '../types';
import { ASSETS } from '../constants/assets';

interface AgreementModalProps {
  agreement: LoveAgreement;
  order: 2 | 3 | 4;
  onClose: () => void;
  onConfirm: (note?: string) => void;
}

const APPEAL_STICKER: Record<2 | 3 | 4, { src: string; alt: string }> = {
  2: { src: ASSETS.bearKissChu, alt: 'Bear giving a sweet kiss' },
  3: { src: ASSETS.bearGiftBox, alt: 'Bear popping out of a gift box with hearts' },
  4: { src: ASSETS.bearWingedHeart, alt: 'Bear peeking over a winged heart' },
};

export function AgreementModal({
  agreement,
  order,
  onClose,
  onConfirm,
}: AgreementModalProps) {
  const sticker = APPEAL_STICKER[order];
  const [sealed, setSealed] = useState(false);
  const [note, setNote] = useState('');
  const [ringKey, setRingKey] = useState(0);

  const handleSeal = () => {
    setSealed(true);
    setRingKey((k) => k + 1);
  };

  const handleProceed = () => {
    if (!sealed) {
      handleSeal();
      return;
    }
    onConfirm(note.trim() || undefined);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agreement-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/78 p-4 backdrop-blur-md"
    >
      <div className="animate-modal-rise relative w-full max-w-[500px]">
        {/* Translucent Pushpin */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-7 left-1/2 z-30 -translate-x-1/2 drop-shadow-[0_12px_14px_rgba(0,0,0,0.55)]"
        >
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
            <line
              x1="32"
              y1="38"
              x2="32"
              y2="56"
              stroke="#e2e8f0"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <ellipse cx="32" cy="36" rx="15" ry="6.5" fill="#1e293b" />
            <rect
              x="24"
              y="18"
              width="16"
              height="18"
              rx="4"
              fill={agreement.pinColor}
            />
            <ellipse cx="32" cy="18" rx="15" ry="9" fill={agreement.pinColor} />
            <ellipse
              cx="27"
              cy="15"
              rx="5"
              ry="2.5"
              fill="rgba(255,255,255,0.75)"
            />
          </svg>
        </div>

        <div
          className={`stamp-perforated relative max-h-[88svh] overflow-y-auto rounded-[24px] bg-gradient-to-br ${agreement.accentBg} px-7 pb-8 pt-12 text-white shadow-[0_32px_80px_rgba(0,0,0,0.7)] sm:px-9`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করো"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/20 text-white/90 transition-colors hover:bg-black/35 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-start justify-between gap-3 pr-8">
            <div>
              <p className="text-sm font-semibold text-white/85 sm:text-base">
                {agreement.kicker}
              </p>
              <h2
                id="agreement-title"
                className="mt-1 font-display text-[1.75rem] font-bold leading-[1.15] sm:text-[2.3rem]"
              >
                {agreement.title}
              </h2>
            </div>
            <img
              src={sticker.src}
              alt={sticker.alt}
              className="h-20 w-20 shrink-0 rounded-2xl bg-white object-contain p-1 shadow-[0_10px_22px_rgba(0,0,0,0.28)] sm:h-24 sm:w-24"
            />
          </div>

          <p className="mt-4 text-[1.18rem] font-bold leading-snug text-white sm:mt-5 sm:text-[1.42rem]">
            “{agreement.promise}”
          </p>

          <p className="mt-2 text-sm font-medium leading-relaxed text-white/88 sm:mt-3 sm:text-base">
            {agreement.finePrint}
          </p>

          {agreement.notePlaceholder && (
            <div className="mt-5">
              <label
                htmlFor="golu-note"
                className="block text-base font-semibold text-white/95"
              >
                বাবাইয়ের জন্য তোমার মনের কথা
              </label>
              <textarea
                id="golu-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={agreement.notePlaceholder}
                className="mt-2 w-full rounded-2xl border-2 border-white/30 bg-black/25 px-4 py-3 text-base font-medium text-white placeholder:text-white/55 focus:border-white focus:outline-none"
              />
            </div>
          )}

          {/* Interactive Heart Wax Seal Signer */}
          <div className="mt-7 flex flex-col items-center">
            <button
              type="button"
              onClick={handleSeal}
              className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/55 bg-white/15 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white cursor-pointer"
              aria-label={agreement.sealPrompt}
            >
              {ringKey > 0 && (
                <span
                  key={ringKey}
                  aria-hidden="true"
                  className="animate-ring-pulse absolute inset-0 rounded-full border-4 border-white"
                />
              )}
              <Heart
                className={`h-11 w-11 transition-all duration-300 ${
                  sealed
                    ? 'scale-110 fill-[#ffe4e6] text-[#ffe4e6] drop-shadow-[0_0_16px_rgba(255,228,230,0.85)]'
                    : 'text-white/90'
                }`}
                strokeWidth={2.2}
              />
            </button>
            <span className="mt-3 text-base font-semibold text-white">
              {sealed ? 'সিলমোহর লেগে গেছে!' : agreement.sealPrompt}
            </span>
          </div>

          <button
            type="button"
            onClick={handleProceed}
            className={`mt-7 flex h-15 w-full items-center justify-center gap-2.5 rounded-2xl px-6 font-display text-xl font-bold shadow-[0_14px_30px_rgba(0,0,0,0.3)] transition-all duration-200 active:scale-[0.98] cursor-pointer ${
              sealed
                ? 'bg-[#FAF7F2] text-[#0b1026] hover:scale-[1.015] hover:bg-white'
                : 'bg-white/25 text-white hover:bg-white/35'
            }`}
          >
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <span>{sealed ? 'এখন উপহারটি খোলো' : agreement.confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
