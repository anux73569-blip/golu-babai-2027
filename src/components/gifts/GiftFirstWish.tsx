import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { YearTransition } from '../YearTransition';
import { CertificateCard } from '../CertificateCard';
import { QuickJumpBar } from '../QuickJumpBar';
import { ASSETS } from '../../constants/assets';

interface GiftFirstWishProps {
  kissCount: number;
  openedAtIso?: string;
  onAddKisses: (amount: number) => void;
  onBack: () => void;
  triggerBurst: (intensity?: 'normal' | 'huge') => void;
}

interface FloatingEmoji {
  id: number;
  emoji: string;
  left: number;
  tx: number;
  size: number;
}

function getMilestone(count: number): string {
  if (count > 1000)
    return `${count.toLocaleString()} KISSES! +${(count - 1000).toLocaleString()} extra beyond 1,000 — counted on your certificate 💋🔥`;
  if (count === 1000)
    return '1,000 KISSES unlocked! Babai owes you unlimited refills all year 💋';
  if (count >= 500)
    return 'Halfway to 1,000 KISS! Golu is officially spoiled in 2027 😘';
  if (count >= 250)
    return '250 KISSES claimed — keep tapping, don’t be shy! 🥰';
  if (count >= 100)
    return '100 KISSES in! Best start to a New Year ever 💖';
  if (count >= 25)
    return '25 KISSES claimed — still just warming up 💋';
  if (count >= 1)
    return 'First KISS claimed! Tap the big kissing emojis for more 😘';
  return 'Tap the big emojis below to claim your first KISS of 2027 💋';
}

export function GiftFirstWish({
  kissCount,
  openedAtIso,
  onAddKisses,
  onBack,
  triggerBurst,
}: GiftFirstWishProps) {
  const [isKissing, setIsKissing] = useState(false);
  const [floaters, setFloaters] = useState<FloatingEmoji[]>([]);

  const spawnEmojis = (num: number) => {
    const pool = ['💋', '😘', '💖', '❤️', '🥰', '✨'];
    const batch: FloatingEmoji[] = Array.from({ length: num }, (_, i) => ({
      id: Date.now() + Math.random() + i,
      emoji: pool[Math.floor(Math.random() * pool.length)],
      left: 24 + Math.random() * 52,
      tx: (Math.random() - 0.5) * 90,
      size: 28 + Math.floor(Math.random() * 22),
    }));
    setFloaters((prev) => [...prev.slice(-18), ...batch]);
    window.setTimeout(() => {
      const ids = new Set(batch.map((f) => f.id));
      setFloaters((prev) => prev.filter((f) => !ids.has(f.id)));
    }, 1200);
  };

  const handleKiss = (amount: number) => {
    setIsKissing(true);
    onAddKisses(amount);
    spawnEmojis(amount >= 50 ? 12 : 5);
    if (amount >= 50 || kissCount + amount === 1000) {
      triggerBurst('huge');
    } else if ((kissCount + amount) % 10 === 0) {
      triggerBurst('normal');
    }
    window.setTimeout(() => setIsKissing(false), 320);
  };

  const progress = Math.min(100, (kissCount / 1000) * 100);

  return (
    <article className="animate-fade-in relative z-10 mx-auto w-full max-w-4xl px-4 pb-16 pt-0 sm:px-8 sm:pb-20 sm:pt-2">
      <QuickJumpBar
        onBack={onBack}
        badge="1st Gift · Free Unlock"
        items={[
          { label: 'কিস গেম 💋', targetId: 'kiss-game' },
          { label: 'সার্টিফিকেট', targetId: 'certificate-section-1' },
          { label: 'উপরে', targetId: 'top' },
        ]}
      />

      {/* Main Poster Hero */}
      <div className="flex flex-col items-center text-center">
        <div className="scale-[0.82] origin-center sm:scale-100">
          <YearTransition size="hero" onYearClick={() => triggerBurst('normal')} />
        </div>

        <h1 className="mt-2 font-display text-[2.05rem] font-bold leading-[1.08] tracking-tight text-[#fffaf5] sm:mt-8 sm:text-[3.8rem]">
          Happy New Year,{' '}
          <span
            className="font-semibold italic text-[#fde047]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            my love!
          </span>
        </h1>

        <p className="mt-2.5 max-w-2xl font-display text-[1.22rem] font-bold leading-snug text-[#fff3e6] sm:mt-5 sm:text-[2.1rem]">
          আমি Babai, আর এই বছর তোমাকে{' '}
          <span className="text-[#fde047]">1,000 KISS</span> দিতে চাই 💋
        </p>

        <p className="mt-1.5 max-w-xl text-sm font-medium leading-snug text-[#ffe6df]/90 sm:mt-3 sm:text-xl sm:leading-relaxed">
          Every smile, every late-night talk, every silly laugh — all of 2027 wrapped around you.
        </p>
      </div>

      {/* Clothespin Hanging Cream Polaroid with GIANT Interactive Kissing Emojis */}
      <div id="kiss-game" className="relative mx-auto mt-10 max-w-2xl scroll-mt-28 sm:mt-14">
        {/* Braided rope behind clothespin */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 44"
          className="pointer-events-none absolute -top-9 left-0 z-0 h-11 w-full opacity-85"
          preserveAspectRatio="none"
        >
          <path d="M0,14 Q400,42 800,12" fill="none" stroke="#6d4323" strokeWidth="9" strokeLinecap="round" />
          <path d="M0,14 Q400,42 800,12" fill="none" stroke="#a97142" strokeWidth="4" strokeDasharray="14 10" strokeLinecap="round" />
        </svg>

        {/* Wooden clothespin */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/2 z-30 -translate-x-1/2 drop-shadow-[0_14px_18px_rgba(30,0,0,0.48)]"
        >
          <svg width="44" height="82" viewBox="0 0 48 92" fill="none">
            <rect x="8" y="2" width="32" height="86" rx="5" fill="#c98544" />
            <line x1="24" y1="14" x2="24" y2="86" stroke="#5b2f0c" strokeWidth="2.2" />
            <rect x="6" y="34" width="36" height="8" rx="3" fill="#432818" opacity="0.82" />
          </svg>
        </div>

        <div className="relative z-10 overflow-hidden rounded-[8px] border-[12px] border-[#fff9f0] bg-[#fbf4e9] px-5 pb-8 pt-10 text-[#4a0e16] shadow-[0_32px_70px_rgba(35,0,5,0.5)] sm:px-8">
          {/* Interactive Giant Emoji Stage */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => handleKiss(1)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleKiss(1);
              }
            }}
            aria-label="Tap to trigger a giant KISS emoji burst"
            className="relative flex min-h-[250px] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#9f1218] via-[#b91c1c] to-[#7a0c12] p-6 text-center shadow-inner focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 cursor-pointer select-none sm:min-h-[285px]"
          >
            {/* Floating Burst Emojis */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
              {floaters.map((f) => (
                <span
                  key={f.id}
                  className="animate-pop-heart absolute bottom-[28%]"
                  style={{
                    left: `${f.left}%`,
                    fontSize: `${f.size}px`,
                    ['--tx' as string]: `${f.tx}px`,
                  }}
                >
                  {f.emoji}
                </span>
              ))}
            </div>

            {/* Golden burst halo when tapped */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-52 w-52 rounded-full bg-[#fde047]/35 blur-3xl transition-transform duration-300"
              style={{ transform: isKissing ? 'scale(1.45)' : 'scale(0.85)' }}
            />

            {/* Cute Kawaii Panda & Bear Kiss Sticker */}
            <div className="relative z-10 flex items-center justify-center">
              <img
                src={ASSETS.pandaBearKiss}
                alt="Cute panda and bear kissing"
                draggable={false}
                className="h-44 w-auto object-contain drop-shadow-[0_14px_26px_rgba(30,0,4,0.42)] transition-transform duration-200 sm:h-56"
                style={{
                  transform: isKissing
                    ? 'scale(1.16) rotate(-3deg)'
                    : 'scale(1) rotate(0deg)',
                }}
              />
            </div>

            <p className="relative z-10 mt-3 font-display text-lg font-bold text-[#fde68a]">
              Tap for a BIG KISSY! 💋
            </p>
          </div>

          {/* Live 1,000 KISS Counter */}
          <div className="mt-6 flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-3">
              <img
                src={ASSETS.bearKissChu}
                alt="Cute bear giving a kiss"
                className="h-16 w-16 shrink-0 rounded-2xl border border-[#f0d8ce] bg-white object-contain p-1 shadow-sm sm:h-20 sm:w-20"
              />
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[2.4rem] font-bold leading-none text-[#8f1116] tabular-nums sm:text-[3.5rem]">
                  {kissCount.toLocaleString()}
                </span>
                <span className="font-display text-lg font-bold text-[#b91c1c] sm:text-2xl">
                  / 1,000 KISS
                </span>
              </div>
            </div>

            <div className="mt-4 h-3.5 w-full max-w-md overflow-hidden rounded-full bg-[#e9d5cc]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#b91c1c] via-[#e11d48] to-[#f59e0b] transition-all duration-300"
                style={{ width: `${Math.max(progress, kissCount > 0 ? 3 : 0)}%` }}
              />
            </div>

            <p className="mt-3 text-lg font-semibold text-[#5c161e]">
              {getMilestone(kissCount)}
            </p>

            <div className="mt-6 flex w-full max-w-md flex-col gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={() => handleKiss(1)}
                className="flex min-h-[68px] w-full flex-1 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#b91c1c] to-[#88131a] px-7 py-4 font-display text-[1.35rem] font-bold text-white shadow-[0_14px_28px_rgba(136,19,26,0.34)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.96] cursor-pointer sm:min-h-[64px]"
              >
                <Heart className="h-6 w-6 fill-current" aria-hidden="true" />
                <span>Send 1 KISS 💋</span>
              </button>
              <button
                type="button"
                onClick={() => handleKiss(50)}
                className="flex min-h-[68px] w-full flex-1 items-center justify-center gap-2.5 rounded-2xl border-2 border-[#b91c1c]/40 bg-white px-7 py-4 font-display text-[1.35rem] font-bold text-[#8f1116] shadow-sm transition-all duration-150 hover:bg-rose-50 active:scale-[0.96] cursor-pointer sm:min-h-[64px]"
              >
                <Sparkles className="h-6 w-6" aria-hidden="true" />
                <span>+50 KISSY 😘</span>
              </button>
            </div>
          </div>
        </div>

        {/* Small Hanumanji corner sticker */}
        <img
          src={ASSETS.hanuman}
          alt="ছোট্ট হনুমানজি"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -right-2 z-20 w-14 rotate-[6deg] drop-shadow-[0_8px_14px_rgba(25,0,0,0.42)] sm:-bottom-5 sm:-right-4 sm:w-18"
        />
      </div>

      {/* Live Automatic Certificate #1 Preview (kept intact!) */}
      <CertificateCard
        order={1}
        openedAtIso={openedAtIso}
        kissCount={kissCount}
        title="1st Gift Certificate"
        subtitle="তোমার নাম (GOLU), claimed KISS count, আর exact opening date & time সহ ছবিটি download করে রাখো।"
      />

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={onBack}
          className="h-15 w-full max-w-sm rounded-xl bg-[#fffaf5] px-8 font-display text-xl font-bold text-[#8f1116] shadow-xl transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          Open Next Gift →
        </button>
      </div>
    </article>
  );
}
