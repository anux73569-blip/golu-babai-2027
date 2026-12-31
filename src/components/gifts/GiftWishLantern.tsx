import React, { useEffect, useRef, useState } from 'react';
import { Send, Sparkles, X } from 'lucide-react';
import { WISH_SUGGESTIONS } from '../../data/gifts';
import { LanternSvg } from '../LanternSvg';
import { CertificateCard } from '../CertificateCard';
import { QuickJumpBar } from '../QuickJumpBar';
import { ASSETS } from '../../constants/assets';

interface GiftWishLanternProps {
  openedAtIso?: string;
  wishCount: number;
  wishGranted: boolean;
  onWishLaunched: () => void;
  onBack: () => void;
  triggerBurst: (intensity?: 'normal' | 'huge') => void;
}

export function GiftWishLantern({
  openedAtIso,
  wishCount,
  wishGranted,
  onWishLaunched,
  onBack,
  triggerBurst,
}: GiftWishLanternProps) {
  const [wishText, setWishText] = useState('');
  const [isFlying, setIsFlying] = useState(false);
  const [flightKey, setFlightKey] = useState(0);
  const [showGrantedPopup, setShowGrantedPopup] = useState(false);
  const [validationMsg, setValidationMsg] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const launchLantern = (text: string) => {
    const clean = text.trim();
    if (!clean) {
      setValidationMsg('আগে মনের ইচ্ছেটা লেখো অথবা নিচের যেকোনো একটা বেছে নাও।');
      return;
    }
    if (isFlying) return;

    setValidationMsg(null);
    setShowGrantedPopup(false);
    setFlightKey((k) => k + 1);
    setIsFlying(true);
    setWishText('');
    onWishLaunched();
    triggerBurst('normal');

    if (timerRef.current) window.clearTimeout(timerRef.current);
    // Match the 6.8s medium-pace center circle swim + Hi Golu wave before God popup!
    timerRef.current = window.setTimeout(() => {
      setIsFlying(false);
      setShowGrantedPopup(true);
      triggerBurst('huge');
    }, 6650);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    launchLantern(wishText);
  };

  return (
    <article className="animate-fade-in relative z-10 mx-auto w-full max-w-4xl px-4 pb-16 pt-0 sm:px-8 sm:pb-20 sm:pt-2">
      {/* Ambient glowing sky lanterns around background (honoring attached Lantern Festival reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="animate-ambient-lantern absolute left-[-18px] top-[14%] opacity-75 sm:left-[4%]"
          style={{ animationDelay: '0s' }}
        >
          <LanternSvg className="w-20 sm:w-28" warmVariant="crimson" />
        </div>
        <div
          className="animate-ambient-lantern absolute right-[-14px] top-[18%] opacity-80 sm:right-[5%]"
          style={{ animationDelay: '1.8s' }}
        >
          <LanternSvg className="w-24 sm:w-32" warmVariant="gold" />
        </div>
        <div
          className="animate-ambient-lantern absolute bottom-[14%] left-[4%] opacity-55 sm:left-[9%]"
          style={{ animationDelay: '3.2s' }}
        >
          <LanternSvg className="w-16 sm:w-22" warmVariant="orange" />
        </div>
        <div
          className="animate-ambient-lantern absolute bottom-[22%] right-[6%] opacity-50 sm:right-[10%]"
          style={{ animationDelay: '4.4s' }}
        >
          <LanternSvg className="w-16 sm:w-20" warmVariant="crimson" />
        </div>
        {/* Crisp four-point sparkles */}
        {[
          ['16%', '12%'],
          ['82%', '10%'],
          ['24%', '42%'],
          ['78%', '46%'],
          ['12%', '74%'],
          ['88%', '70%'],
        ].map(([left, top], i) => (
          <span
            key={i}
            className="animate-twinkle absolute h-2.5 w-2.5 rounded-full bg-[#fef9c3] shadow-[0_0_16px_#fde047]"
            style={{ left, top, animationDelay: `${i * 0.5}s` }}
          />
        ))}
      </div>

      {/* GIANT FANCY LANTERN: Appears immediately -> Circles Center -> Says Hi Golu -> Exits Top-Left! */}
      {isFlying && (
        <div
          aria-live="polite"
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#180406]/42 backdrop-blur-[2px]"
        >
          <div key={flightKey} className="animate-grand-lantern relative">
            {/* Speech bubble saying Hi to Golu during the center circle swim */}
            <div className="animate-lantern-hi absolute -top-14 left-1/2 z-20 whitespace-nowrap rounded-2xl border-2 border-[#fde047] bg-[#fffaf2] px-4 py-1.5 text-center shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
              <span className="font-display text-lg font-bold text-[#8f1116] sm:text-xl">
                Hi Golu! 👋💛
              </span>
            </div>
            <LanternSvg
              fancy
              className="w-[175px] drop-shadow-[0_0_85px_rgba(251,191,36,0.95)] sm:w-[230px]"
              warmVariant="gold"
            />
          </div>
          <p className="absolute bottom-8 inset-x-4 text-center font-display text-lg font-bold text-amber-100 drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)] sm:bottom-10 sm:text-2xl">
            তোমার গোপন wish নিয়ে ফানুস আকাশে যাচ্ছে… ✨
          </p>
        </div>
      )}

      {/* Sticky Bengali Quick-Jump Bar */}
      <QuickJumpBar
        onBack={onBack}
        badge="2nd Gift · Wish Lantern"
        items={[
          { label: 'ইচ্ছে লেখো 🏮', targetId: 'wish-composer' },
          { label: 'সার্টিফিকেট', targetId: 'certificate-section-2' },
          { label: 'উপরে', targetId: 'top' },
        ]}
      />

      {/* Compact Mobile-First Header with Lantern + Baby Hanumanji Sticker */}
      <header className="relative z-10 flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-3">
          <LanternSvg className="w-16 sm:w-28 drop-shadow-[0_0_32px_rgba(251,146,60,0.65)]" warmVariant="orange" />
          <img
            src={ASSETS.hanuman}
            alt="ছোট্ট হনুমানজি"
            className="w-16 rotate-[6deg] drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)] sm:w-22"
          />
        </div>

        <h1 className="mt-2 font-display text-[1.95rem] font-bold leading-[1.08] text-[#fffaf5] sm:mt-4 sm:text-[3.5rem]">
          2027{' '}
          <span
            className="font-semibold italic text-[#fde047]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Wish Lantern
          </span>
        </h1>

        <p className="mt-1.5 max-w-2xl text-sm font-medium leading-snug text-[#ffe6df]/92 sm:mt-3 sm:text-xl sm:leading-relaxed">
          তোমার গোপন wish লেখো — ফানুসটি আকাশে উড়ে ভগবান (ছোট্ট বান্দর)-এর কাছে পৌঁছে যাবে!
        </p>
      </header>

      {/* Secret Wish Composer (immediately visible on mobile!) */}
      <section
        id="wish-composer"
        className="relative z-10 mt-4 scroll-mt-28 rounded-[22px] border border-amber-300/35 bg-gradient-to-br from-[#3c0a0d]/88 via-[#26070a]/90 to-[#140305]/92 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-md sm:mt-8 sm:rounded-[28px] sm:p-9"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <label
                  htmlFor="secret-wish-input"
                  className="block font-display text-xl font-bold text-[#fef3c7] sm:text-2xl"
                >
                  তোমার গোপন ইচ্ছেটি লেখো
                </label>
                <p className="mt-1 text-sm font-medium text-amber-100/80 sm:text-base">
                  তোমার আসল ইচ্ছেটি কোথাও দেখানো বা সার্টিফিকেটে লেখা হবে না।
                </p>
              </div>
              <img
                src={ASSETS.bearWingedHeart}
                alt="Cute bear holding a winged heart"
                className="h-16 w-16 shrink-0 rounded-2xl bg-white object-contain p-1 shadow-md sm:h-18 sm:w-18"
              />
            </div>

            <textarea
              id="secret-wish-input"
              rows={3}
              value={wishText}
              onChange={(e) => {
                setWishText(e.target.value);
                if (validationMsg) setValidationMsg(null);
              }}
              placeholder="যেমন: ২০২৭ সালে আমরা দুজন যেন আরও অনেক খুশি থাকি…"
              className="mt-4 w-full rounded-2xl border-2 border-amber-200/35 bg-black/45 px-5 py-4 text-lg font-medium text-white placeholder:text-amber-100/40 focus:border-amber-300 focus:outline-none focus:ring-4 focus:ring-amber-300/25"
            />

            {validationMsg && (
              <p role="alert" className="mt-2 text-base font-semibold text-rose-200">
                {validationMsg}
              </p>
            )}
          </div>

          {/* Quick tap wish starters */}
          <div className="flex flex-wrap gap-2.5">
            {WISH_SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setWishText(s);
                  if (validationMsg) setValidationMsg(null);
                }}
                className="min-h-[44px] rounded-xl border border-amber-200/30 bg-amber-300/12 px-4 py-2 text-base font-medium text-amber-100 transition-colors hover:bg-amber-300/25 cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={isFlying}
            className="flex h-16 w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#f97316] via-[#fbbf24] to-[#fde047] px-7 font-display text-2xl font-bold text-[#3b0c04] shadow-[0_16px_40px_rgba(249,115,22,0.48)] transition-all duration-200 hover:scale-[1.015] active:scale-[0.98] disabled:opacity-65 cursor-pointer"
          >
            <Send className="h-6 w-6" aria-hidden="true" />
            <span>{isFlying ? 'ফানুস আকাশে উড়ছে…' : 'ফানুস উড়াও'}</span>
          </button>
        </form>

        {wishCount > 0 && (
          <p className="mt-5 text-center text-base font-semibold text-amber-200">
            মোট {wishCount}টি গোপন ইচ্ছে আকাশে পাঠানো হয়েছে (সবকটি সুরক্ষিতভাবে গোপন)।
          </p>
        )}
      </section>

      {/* Downloadable PNG Certificate #2 (Exact Wish HIDDEN!) */}
      <div className="relative z-10">
        <CertificateCard
          order={2}
          openedAtIso={openedAtIso}
          wishGranted={wishGranted}
          title="২য় উপহারের ফানুস সার্টিফিকেট"
          subtitle="এখানে ফানুসের ছবি, GOLU নাম, সঠিক তারিখ ও সময় থাকবে — কিন্তু তোমার আসল ইচ্ছেটি সম্পূর্ণ গোপন রেখে লেখা থাকবে যে ভগবান (ছোট্ট বান্দর) সেটি মঞ্জুর করেছেন।"
          buttonLabel="ফানুস সার্টিফিকেট ডাউনলোড করো (PNG)"
        />
      </div>

      {/* Bottom Action */}
      <div className="relative z-10 mt-10 flex justify-center">
        <button
          type="button"
          onClick={onBack}
          className="h-15 w-full max-w-sm rounded-xl bg-[#fffaf5] px-8 font-display text-xl font-bold text-[#8f1116] shadow-xl transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          Open Next Gift →
        </button>
      </div>

      {/* God (Choto Bandor) Wish Granted Popup! */}
      {showGrantedPopup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wish-granted-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-5 backdrop-blur-md"
        >
          <div className="animate-modal-rise relative w-full max-w-md rounded-[28px] border-2 border-amber-300/60 bg-gradient-to-b from-[#4c1015] via-[#2b090e] to-[#120408] px-7 pb-8 pt-10 text-center shadow-[0_32px_90px_rgba(251,146,60,0.45)]">
            <button
              type="button"
              onClick={() => setShowGrantedPopup(false)}
              aria-label="পপআপ বন্ধ করো"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto flex items-center justify-center gap-2">
              <img
                src={ASSETS.hanuman}
                alt="ছোট্ট হনুমানজি"
                className="w-28 drop-shadow-[0_12px_24px_rgba(251,146,60,0.45)] sm:w-32"
              />
            </div>

            <div className="mt-2 inline-flex items-center gap-1.5 text-base font-bold text-amber-200">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <span>আকাশ থেকে বার্তা এসেছে</span>
            </div>

            <h2
              id="wish-granted-title"
              className="mt-2 font-display text-[2.2rem] font-bold leading-tight text-[#fef3c7]"
            >
              তোমার ইচ্ছে মঞ্জুর হয়েছে!
            </h2>

            <p className="mt-4 text-[1.28rem] font-semibold leading-relaxed text-white">
              ভগবান <span className="text-amber-300">(ছোট্ট বান্দর)</span> তোমার গোপন ইচ্ছেটি শুনে নিয়েছেন এবং খুশি মনে মঞ্জুর করেছেন!
            </p>

            <p className="mt-3 text-base font-medium text-amber-100/80">
              তোমার ইচ্ছেটি একদম গোপন রাখা হয়েছে। এখন নিচে গিয়ে তোমার ফানুস সার্টিফিকেটটি ডাউনলোড করে নাও!
            </p>

            <button
              type="button"
              onClick={() => setShowGrantedPopup(false)}
              className="mt-7 h-14 w-full rounded-2xl bg-gradient-to-r from-[#fbbf24] to-[#fb923c] font-display text-xl font-bold text-[#3b0c04] shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              ধন্যবাদ ভগবান!
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
