import React, { useState } from 'react';
import { ArrowRight, KeyRound, Eye, EyeOff, HelpCircle } from 'lucide-react';
import { PASSCODE } from '../data/gifts';
import { YearTransition } from './YearTransition';
import { ASSETS } from '../constants/assets';

interface PasscodeGateProps {
  onUnlock: () => void;
  triggerBurst: (intensity?: 'normal' | 'huge') => void;
}

export function PasscodeGate({ onUnlock, triggerBurst }: PasscodeGateProps) {
  const [value, setValue] = useState('');
  const [showCode, setShowCode] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);
  const [peeling, setPeeling] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (peeling) return;
    const cleaned = value.trim().toUpperCase();

    if (cleaned === PASSCODE) {
      setError(null);
      setPeeling(true);
      triggerBurst('huge');
      window.setTimeout(() => {
        onUnlock();
      }, 760);
    } else {
      setError(
        cleaned.length === 0
          ? 'আগে তোমার passcode-টি লেখো।'
          : 'Passcode মেলেনি! আরেকবার check করে চেষ্টা করো।'
      );
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
      window.setTimeout(() => setShaking(false), 450);
    }
  };

  return (
    <section className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col items-center justify-center px-4 py-6 sm:px-8 sm:py-12 lg:grid lg:grid-cols-12 lg:gap-14 lg:py-16">
      {/* Decorative braided twine rope across top matching clothespin poster reference */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-2 left-0 z-0 h-16 w-full opacity-85 sm:top-6 sm:h-28"
      >
        <path
          d="M-20,30 Q300,115 620,62 T1240,28"
          fill="none"
          stroke="#6d4323"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M-20,30 Q300,115 620,62 T1240,28"
          fill="none"
          stroke="#a97142"
          strokeWidth="5"
          strokeDasharray="16 12"
          strokeLinecap="round"
        />
      </svg>

      {/* Left / Top Editorial Block */}
      <div className="relative z-10 flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
        <div className="scale-[0.86] origin-center sm:scale-100">
          <YearTransition size="compact" />
        </div>

        <h1 className="mt-2 font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-[#fffaf5] sm:mt-7 sm:text-[3.5rem] lg:text-[4rem]">
          Happy New Year,{' '}
          <span
            className="font-semibold italic text-[#fde047]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            my love!
          </span>
        </h1>

        {/* Hand-drawn golden oval highlight */}
        <div className="relative mt-2.5 inline-flex items-center justify-center px-4 py-1.5 sm:mt-4 sm:px-5 sm:py-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 320 68"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <ellipse
              cx="160"
              cy="34"
              rx="150"
              ry="26"
              fill="none"
              stroke="#fde047"
              strokeWidth="3.5"
              strokeLinecap="round"
              transform="rotate(-1.8 160 34)"
            />
          </svg>
          <span className="relative text-base font-bold text-[#fef3c7] sm:text-2xl">
            Babai has 4 special gifts for Golu
          </span>
        </div>

        <p className="mt-2.5 max-w-md text-[1.02rem] font-medium leading-snug text-[#ffe6df]/90 sm:mt-5 sm:text-[1.3rem] sm:leading-relaxed">
          উপহারগুলো খোলার আগে তোমার secret passcode দাও।
        </p>

        <div className="mt-2.5 flex items-center gap-2 text-xs font-medium text-[#fde68a]/90 sm:mt-6 sm:text-base">
          <span>From Babai</span>
          <span aria-hidden="true">·</span>
          <span>For Golu</span>
          <span aria-hidden="true">·</span>
          <span>1st Jan 2027</span>
        </div>
      </div>

      {/* Right / Bottom Clothespin Hanging Cream Polaroid Passcode Card */}
      <div className="relative z-10 mt-9 w-full max-w-[445px] sm:mt-14 lg:col-span-6 lg:mt-4 lg:justify-self-end">
        <div
          className={`relative transition-transform duration-300 ${
            peeling ? 'animate-ticket-peel' : 'rotate-[-2.2deg] hover:rotate-0'
          } ${shaking ? 'animate-shake' : ''}`}
        >
          {/* Wooden Clothespin holding the Polaroid card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 left-1/2 z-30 -translate-x-1/2 drop-shadow-[0_14px_18px_rgba(30,0,0,0.48)]"
          >
            <svg width="48" height="92" viewBox="0 0 48 92" fill="none">
              <defs>
                <linearGradient id="woodClip" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9a5b24" />
                  <stop offset="48%" stopColor="#d99a5b" />
                  <stop offset="100%" stopColor="#7c4417" />
                </linearGradient>
              </defs>
              <rect x="8" y="2" width="32" height="86" rx="5" fill="url(#woodClip)" />
              <line x1="24" y1="14" x2="24" y2="86" stroke="#5b2f0c" strokeWidth="2.2" />
              <rect x="6" y="34" width="36" height="8" rx="3" fill="#432818" opacity="0.82" />
              <line x1="12" y1="20" x2="12" y2="78" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
            </svg>
          </div>

          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-[6px] bg-[#fbf4e9] px-5 pb-6 pt-11 text-[#4a0e16] shadow-[0_32px_70px_rgba(35,0,5,0.52)] sm:px-9 sm:pb-9 sm:pt-14"
          >
            {/* Subtle aged Polaroid warm grain border tint */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 border-[8px] border-[#fff9f0] sm:border-[10px]"
            />

            <div className="relative z-10 flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="passcode-input"
                      className="font-display text-xl font-bold text-[#8f1116] sm:text-[1.85rem]"
                    >
                      Enter Passcode
                    </label>
                    <KeyRound className="h-5 w-5 text-[#b91c1c]" aria-hidden="true" />
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-[#7c353a] sm:mt-1 sm:text-base">
                    সঠিক code দিলেই চারটি gift box খুলে যাবে।
                  </p>
                </div>
                <img
                  src={ASSETS.bearHeart}
                  alt="Cute bear holding a heart"
                  className="h-14 w-14 shrink-0 rounded-2xl border border-[#f0d8ce] bg-white object-contain p-1 shadow-sm sm:h-16 sm:w-16"
                />
              </div>

              <div className="relative mt-4 sm:mt-6">
                <input
                  id="passcode-input"
                  type={showCode ? 'text' : 'password'}
                  value={value}
                  onChange={(e) => {
                    setValue(e.target.value.toUpperCase());
                    if (error) setError(null);
                  }}
                  placeholder="TYPE CODE"
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  className="h-16 w-full rounded-xl border-2 border-[#d4a59a] bg-white px-5 pr-14 font-mono text-2xl font-bold tracking-[0.16em] text-[#7a0c12] placeholder:tracking-[0.08em] placeholder:text-[#b48a84] focus:border-[#b91c1c] focus:outline-none focus:ring-4 focus:ring-[#b91c1c]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowCode((s) => !s)}
                  aria-label={showCode ? 'Hide passcode' : 'Show passcode'}
                  className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl text-[#8f1116]/75 transition-colors hover:bg-rose-100 hover:text-[#8f1116] cursor-pointer"
                >
                  {showCode ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>

              {error && (
                <p role="alert" className="mt-3 text-base font-bold text-[#b91c1c]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={peeling}
                className="mt-6 flex h-15 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#b91c1c] to-[#88131a] px-6 font-display text-xl font-bold text-white shadow-[0_12px_26px_rgba(136,19,26,0.34)] transition-all duration-200 hover:scale-[1.015] active:scale-[0.98] cursor-pointer disabled:opacity-70"
              >
                <span>{peeling ? 'Unlocking Gifts…' : 'Unlock My Gifts'}</span>
                <ArrowRight className="h-6 w-6" aria-hidden="true" />
              </button>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#e5cfc5] pt-4">
                <span className="font-mono text-xs font-bold text-[#9f1218]">
                  01 JAN 2027
                </span>
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#8f1116] underline-offset-4 hover:underline cursor-pointer"
                >
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{showHint ? 'Hide clue' : 'Need a clue?'}</span>
                </button>
              </div>

              {showHint && (
                <p className="mt-1 text-center text-sm font-bold text-[#9f1218]">
                  তোমার nickname (capital letters) + new year, no space.
                </p>
              )}
            </div>
          </form>

          {/* Cute Baby Hanumanji corner sticker peeking off Polaroid */}
          <img
            src={ASSETS.hanuman}
            alt="ছোট্ট হনুমানজি"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 -right-3 z-20 w-16 rotate-[8deg] drop-shadow-[0_10px_18px_rgba(25,0,0,0.45)] sm:-bottom-6 sm:-right-5 sm:w-20"
          />
        </div>
      </div>
    </section>
  );
}
