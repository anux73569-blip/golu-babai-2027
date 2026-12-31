import { useEffect, useState } from 'react';

interface YearTransitionProps {
  autoRoll?: boolean;
  size?: 'hero' | 'compact';
  onYearClick?: () => void;
}

export function YearTransition({
  autoRoll = true,
  size = 'hero',
  onYearClick,
}: YearTransitionProps) {
  const [step, setStep] = useState<'25' | '26' | '27'>('26');

  useEffect(() => {
    if (!autoRoll) return;
    const t = window.setTimeout(() => setStep('27'), 700);
    return () => window.clearTimeout(t);
  }, [autoRoll]);

  const replay = () => {
    setStep('25');
    window.setTimeout(() => setStep('26'), 380);
    window.setTimeout(() => setStep('27'), 980);
    onYearClick?.();
  };

  const idx = step === '25' ? 0 : step === '26' ? 1 : 2;
  const isHero = size === 'hero';

  return (
    <button
      type="button"
      onClick={replay}
      title="Tap to replay 2026 to 2027"
      className="group inline-flex flex-col items-center rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer"
    >
      <div
        className={`flex items-center justify-center ${
          isHero ? 'gap-3 sm:gap-5' : 'gap-2.5'
        }`}
      >
        <div className="flex flex-col items-center leading-none select-none">
          <span
            className={`font-display font-bold tracking-[0.22em] text-[#fde047] ${
              isHero ? 'text-sm sm:text-lg mb-1' : 'text-xs mb-1'
            }`}
          >
            HAPPY
          </span>
          <span
            className={`font-display font-bold text-[#fffaf5] leading-[0.92] tabular-nums ${
              isHero
                ? 'text-[3.8rem] sm:text-[5.6rem] lg:text-[6.8rem]'
                : 'text-[2.9rem] sm:text-[3.7rem]'
            }`}
          >
            20
          </span>
          <span
            className={`font-display font-bold tracking-[0.16em] text-[#fef3c7] ${
              isHero ? 'text-sm sm:text-lg mt-1' : 'text-xs mt-1'
            }`}
          >
            NEW YEAR
          </span>
        </div>

        <div
          className={`relative overflow-hidden rounded-2xl border-2 border-[#fff5ea]/80 shadow-[0_18px_40px_rgba(40,0,4,0.45)] transition-transform duration-300 group-hover:scale-[1.03] ${
            isHero
              ? 'h-[8.3rem] w-[6.8rem] sm:h-[11.2rem] sm:w-[9.2rem] lg:h-[13rem] lg:w-[10.8rem]'
              : 'h-[6.1rem] w-[5.1rem] sm:h-[7.2rem] sm:w-[6.1rem]'
          }`}
          style={{
            background:
              step === '27'
                ? 'linear-gradient(155deg, #fffaf2 0%, #fde6d8 100%)'
                : 'linear-gradient(155deg, #f5c6aa 0%, #e7a48a 100%)',
            transition: 'background 700ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-5 bg-gradient-to-b from-black/15 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-5 bg-gradient-to-t from-black/15 to-transparent"
          />

          <div
            className="flex flex-col items-center will-change-transform"
            style={{
              height: '300%',
              transform: `translate3d(0, ${-idx * 33.3333}%, 0)`,
              transition: 'transform 820ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {(['25', '26', '27'] as const).map((yr) => (
              <div
                key={yr}
                className="flex w-full items-center justify-center"
                style={{ height: '33.3333%' }}
              >
                <span
                  className={`font-display font-bold leading-none tabular-nums ${
                    yr === step ? 'text-[#9f1218]' : 'text-[#9f1218]/40'
                  } ${
                    isHero
                      ? 'text-[4rem] sm:text-[5.8rem] lg:text-[7rem]'
                      : 'text-[3rem] sm:text-[3.7rem]'
                  }`}
                >
                  {yr}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <span className="mt-3 text-sm font-medium text-[#ffe8dc]/85 transition-colors group-hover:text-white">
        {step === '27' ? '2026 → 2027 · আবার দেখতে ট্যাপ করো' : 'Rolling into 2027…'}
      </span>
    </button>
  );
}
