import { useEffect, useState } from 'react';
import { GiftBoxDesign, OpenOrder } from '../types';
import { ORDER_META } from '../data/gifts';
import { ASSETS } from '../constants/assets';

interface UnboxingStageProps {
  box: GiftBoxDesign;
  order: OpenOrder;
  onComplete: () => void;
  triggerBurst: (intensity?: 'normal' | 'huge') => void;
}

type Phase = 'lift' | 'rumble' | 'erupt' | 'rise';

export function UnboxingStage({
  box,
  order,
  onComplete,
  triggerBurst,
}: UnboxingStageProps) {
  const [phase, setPhase] = useState<Phase>('lift');

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('rumble'), 380);
    const t2 = window.setTimeout(() => {
      setPhase('erupt');
      triggerBurst('huge');
    }, 1080);
    const t3 = window.setTimeout(() => {
      setPhase('rise');
      triggerBurst('normal');
    }, 1680);
    const t4 = window.setTimeout(() => {
      onComplete();
    }, 2550);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete, triggerBurst]);

  const meta = ORDER_META[order];

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#9f1218]/95 via-[#7a0c12]/96 to-[#4d0509]/96 px-6 backdrop-blur-lg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="h-[72vmin] w-[72vmin] rounded-full blur-[65px] transition-all duration-700"
          style={{
            background:
              phase === 'erupt' || phase === 'rise'
                ? 'conic-gradient(from 0deg, #fde047, #fb7185, #e11d48, #fff5eb, #fde047)'
                : box.glow,
            opacity: phase === 'lift' ? 0.35 : phase === 'rumble' ? 0.58 : 0.72,
            transform:
              phase === 'erupt' || phase === 'rise'
                ? 'scale(1.85) rotate(68deg)'
                : 'scale(0.95)',
          }}
        />
      </div>

      <p className="relative z-20 mb-12 text-center font-display text-2xl font-bold text-[#fffaf5] sm:text-3xl">
        {phase === 'lift' && 'Untying the ribbon…'}
        {phase === 'rumble' && 'Something magical is inside…'}
        {phase === 'erupt' && 'Happy New Year, Golu!'}
        {phase === 'rise' && meta.title}
      </p>

      <div className="relative z-20 flex h-72 w-72 items-center justify-center">
        {(phase === 'erupt' || phase === 'rise') && (
          <div
            aria-hidden="true"
            className="animate-light-erupt pointer-events-none absolute bottom-24 h-[520px] w-48 rounded-full blur-2xl"
            style={{
              background:
                'linear-gradient(180deg, rgba(225,29,72,0) 0%, rgba(124,58,237,0.75) 45%, rgba(56,189,248,0.95) 85%, #ffffff 100%)',
            }}
          />
        )}

        {phase === 'rise' && (
          <div className="animate-card-rise absolute z-30 flex w-72 flex-col items-center rounded-2xl bg-gradient-to-br from-[#FAF7F2] via-[#e0f2fe] to-[#fce7f3] px-6 py-5 text-center text-[#0b1026] shadow-[0_24px_65px_rgba(0,0,0,0.6)]">
            <img
              src={ASSETS.bearGiftBox}
              alt="Bear popping out of a gift box"
              className="mb-2 h-20 w-20 rounded-2xl bg-white object-contain p-1 shadow-sm"
            />
            <span className="text-sm font-bold text-[#1d4ed8]">{meta.tag}</span>
            <span className="mt-1 font-display text-[1.6rem] font-bold leading-snug">
              {meta.title}
            </span>
          </div>
        )}

        <div
          className={`relative mt-16 h-44 w-44 transition-opacity duration-500 ${
            phase === 'rumble' ? 'animate-box-rumble' : ''
          } ${phase === 'rise' ? 'opacity-35 scale-90' : 'opacity-100'}`}
          style={{ perspective: '1000px' }}
        >
          <div
            aria-hidden="true"
            className={`absolute -top-9 left-1/2 z-30 flex -translate-x-1/2 items-end justify-center ${
              phase === 'rumble' || phase === 'erupt' || phase === 'rise'
                ? 'animate-ribbon-fly'
                : ''
            }`}
          >
            <div
              className="h-12 w-12 -rotate-[32deg] rounded-tl-[32px] rounded-tr-[22px] rounded-bl-[8px] rounded-br-[32px]"
              style={{
                background: box.ribbon,
                borderBottom: `4px solid ${box.ribbonDark}`,
              }}
            />
            <div
              className="h-6 w-6 -mx-3 mb-2 z-10 rounded-full"
              style={{ background: box.ribbonDark }}
            />
            <div
              className="h-12 w-12 rotate-[32deg] rounded-tr-[32px] rounded-tl-[22px] rounded-br-[8px] rounded-bl-[32px]"
              style={{
                background: box.ribbon,
                borderBottom: `4px solid ${box.ribbonDark}`,
              }}
            />
          </div>

          <div
            aria-hidden="true"
            className={`absolute -top-2 -left-3 z-20 h-14 w-[calc(100%+24px)] overflow-hidden rounded-xl shadow-2xl ${
              phase === 'erupt' || phase === 'rise' ? 'animate-lid-pop' : ''
            }`}
            style={{ background: box.lidFront }}
          >
            <div className="h-4 w-full" style={{ background: box.lidTop }} />
            <div
              className="ribbon-shimmer absolute inset-y-0 left-1/2 w-9 -translate-x-1/2 overflow-hidden"
              style={{ background: box.ribbon }}
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute top-9 -inset-x-3 z-10 h-6 rounded-full blur-md transition-opacity duration-300"
            style={{
              background:
                'linear-gradient(90deg, #38bdf8, #ffffff, #fb7185)',
              opacity: phase === 'lift' ? 0.25 : 0.95,
            }}
          />

          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 z-10 h-36 overflow-hidden rounded-b-2xl rounded-t-sm shadow-[inset_0_-18px_30px_rgba(0,0,0,0.45),0_26px_55px_rgba(0,0,0,0.65)]"
            style={{ background: box.boxBase }}
          >
            <div
              className="absolute inset-y-0 right-0 w-10 opacity-60"
              style={{ background: box.boxSide }}
            />
            <div
              className="ribbon-shimmer absolute inset-y-0 left-1/2 w-9 -translate-x-1/2 overflow-hidden"
              style={{ background: box.ribbon }}
            />
            <div
              className="absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 opacity-90"
              style={{ background: box.ribbon }}
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="relative z-20 mt-10 min-h-[44px] px-5 text-base font-bold text-[#fde68a] underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer"
      >
        Skip animation
      </button>
    </div>
  );
}
