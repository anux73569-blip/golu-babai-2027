import { Check, Gift } from 'lucide-react';
import { GiftBoxDesign, OpenOrder } from '../types';
import { ORDER_META } from '../data/gifts';

interface GiftBoxCardProps {
  box: GiftBoxDesign;
  openOrder?: OpenOrder;
  nextOrder: number;
  index: number;
  onSelect: (box: GiftBoxDesign) => void;
}

const ORDINAL: Record<number, string> = {
  1: '1st',
  2: '2nd',
  3: '3rd',
  4: '4th',
};

export function GiftBoxCard({
  box,
  openOrder,
  nextOrder,
  index,
  onSelect,
}: GiftBoxCardProps) {
  const isOpened = Boolean(openOrder);
  const revealedTitle = openOrder ? ORDER_META[openOrder].title : null;

  return (
    <button
      type="button"
      onClick={() => onSelect(box)}
      aria-label={
        isOpened
          ? `${box.label}, opened ${ORDINAL[openOrder!]}: ${revealedTitle}. Tap to reopen.`
          : `${box.label}: ${box.subtitle}. Tap to open.`
      }
      style={{ animationDelay: `${index * 0.6}s` }}
      className={`group relative flex w-full flex-col items-center rounded-[16px] border-[4px] border-[#fff9f0] bg-[#fbf4e9] px-2.5 pb-4 pt-6 text-center shadow-[0_18px_40px_rgba(35,0,5,0.4)] transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_32px_65px_rgba(35,0,5,0.55)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#fde047] cursor-pointer sm:rounded-[18px] sm:border-[6px] sm:px-6 sm:pb-7 sm:pt-10 ${
        !isOpened ? 'animate-gift-float' : ''
      } ${index % 2 === 0 ? 'rotate-[-1.2deg]' : 'rotate-[1.2deg]'}`}
    >
      {/* Subtle tape / pin accent on top center of each gift card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 left-1/2 h-5 w-10 -translate-x-1/2 rounded-sm bg-[#d99a5b]/90 shadow-md sm:-top-3.5 sm:h-6 sm:w-14"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 h-24 w-24 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-80 sm:top-10 sm:h-32 sm:w-32"
        style={{
          background: box.glow,
          opacity: isOpened ? 0.2 : 0.45,
        }}
      />

      <div className="relative z-10 flex h-28 w-full max-w-[120px] items-end justify-center sm:h-40 sm:max-w-[168px]">
        <div
          aria-hidden="true"
          className="absolute bottom-1 h-4 w-[80%] rounded-full bg-black/28 blur-md transition-transform duration-300 group-hover:scale-110 sm:h-5"
        />

        <div className="relative h-28 w-28 scale-[0.78] origin-bottom sm:h-32 sm:w-32 sm:scale-100">
          <div
            aria-hidden="true"
            className={`absolute -top-6 left-1/2 z-30 flex -translate-x-1/2 items-end justify-center transition-transform duration-500 ${
              isOpened
                ? '-translate-y-5 -rotate-12 opacity-0'
                : 'group-hover:-translate-y-2 group-hover:scale-105'
            }`}
          >
            <div
              className="h-8 w-8 -rotate-[32deg] rounded-tl-[22px] rounded-tr-[16px] rounded-bl-[6px] rounded-br-[22px] shadow-md"
              style={{
                background: box.ribbon,
                borderBottom: `3px solid ${box.ribbonDark}`,
              }}
            />
            <div
              className="h-4 w-4 -mx-2 mb-1 z-10 rounded-full shadow-inner"
              style={{ background: box.ribbonDark }}
            />
            <div
              className="h-8 w-8 rotate-[32deg] rounded-tr-[22px] rounded-tl-[16px] rounded-br-[6px] rounded-bl-[22px] shadow-md"
              style={{
                background: box.ribbon,
                borderBottom: `3px solid ${box.ribbonDark}`,
              }}
            />
          </div>

          <div
            aria-hidden="true"
            className={`absolute -top-1 -left-2 z-20 h-9 w-[calc(100%+16px)] overflow-hidden rounded-lg shadow-[0_10px_20px_rgba(0,0,0,0.28)] transition-all duration-500 ${
              isOpened
                ? '-translate-y-9 translate-x-6 rotate-[18deg] opacity-65'
                : 'group-hover:-translate-y-2.5 group-hover:-rotate-[2.5deg]'
            }`}
            style={{ background: box.lidFront }}
          >
            <div className="h-3 w-full" style={{ background: box.lidTop }} />
            <div
              className="ribbon-shimmer absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 overflow-hidden shadow-sm"
              style={{ background: box.ribbon }}
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute top-6 inset-x-1 z-10 h-3 rounded-full blur-sm transition-opacity duration-300"
            style={{
              background: box.accentHex,
              opacity: isOpened ? 0.8 : 0.35,
            }}
          />

          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 z-10 h-[5.75rem] overflow-hidden rounded-b-xl rounded-t-sm shadow-[inset_0_-10px_20px_rgba(0,0,0,0.28),0_18px_28px_rgba(0,0,0,0.22)] sm:h-[6.5rem]"
            style={{ background: box.boxBase }}
          >
            <div
              className="absolute inset-y-0 right-0 w-7 opacity-60"
              style={{ background: box.boxSide }}
            />
            <div
              className="absolute inset-0 opacity-25"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,255,255,0.45) 0%, transparent 42%, rgba(255,255,255,0.08) 100%)',
              }}
            />
            <div
              className="ribbon-shimmer absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 overflow-hidden shadow-[0_0_16px_rgba(255,255,255,0.3)]"
              style={{ background: box.ribbon }}
            />
            <div
              className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 opacity-90 shadow-sm"
              style={{ background: box.ribbon }}
            />
            <div
              className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.28)]"
              style={{ background: box.sealColor }}
            >
              {isOpened ? (
                <Check className="h-5 w-5 text-[#4a0e16]" strokeWidth={3} />
              ) : (
                <Gift className="h-4 w-4 text-[#4a0e16]" strokeWidth={2.5} />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-2.5 flex flex-col items-center sm:mt-5">
        <span className="font-display text-[1.08rem] font-bold leading-snug text-[#6d0c13] sm:text-[1.55rem]">
          {isOpened ? revealedTitle : box.label}
        </span>

        <span className="mt-1 text-xs font-medium leading-tight text-[#8f3b40] sm:mt-1.5 sm:text-base">
          {isOpened
            ? `Opened ${ORDINAL[openOrder!]} · View`
            : nextOrder === 1
            ? `${box.subtitle} · 1st Free`
            : `${box.subtitle} · Tap`}
        </span>
      </div>
    </button>
  );
}
