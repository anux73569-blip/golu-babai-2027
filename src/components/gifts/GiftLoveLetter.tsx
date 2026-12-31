import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { LOVE_REASONS } from '../../data/gifts';
import { CertificateCard } from '../CertificateCard';
import { QuickJumpBar } from '../QuickJumpBar';
import { ASSETS } from '../../constants/assets';

interface GiftLoveLetterProps {
  openedAtIso?: string;
  goluNote: string;
  onBack: () => void;
  triggerBurst: (intensity?: 'normal' | 'huge') => void;
}

export function GiftLoveLetter({
  openedAtIso,
  goluNote,
  onBack,
  triggerBurst,
}: GiftLoveLetterProps) {
  const [peeled, setPeeled] = useState(false);
  const [peeling, setPeeling] = useState(false);
  const [flipped, setFlipped] = useState<number[]>([]);

  const handlePeel = () => {
    if (peeling || peeled) return;
    setPeeling(true);
    triggerBurst('huge');
    window.setTimeout(() => {
      setPeeled(true);
      setPeeling(false);
    }, 620);
  };

  const toggleFlip = (index: number) => {
    setFlipped((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <article className="animate-fade-in relative z-10 mx-auto w-full max-w-4xl px-4 pb-16 pt-0 sm:px-8 sm:pb-20 sm:pt-2">
      <QuickJumpBar
        onBack={onBack}
        badge="4th Gift · Final Keepsake"
        items={[
          { label: 'চিঠি 💌', targetId: 'love-letter' },
          { label: 'কার্ডগুলো', targetId: 'truth-cards' },
          { label: 'সার্টিফিকেট', targetId: 'certificate-section-4' },
          { label: 'উপরে', targetId: 'top' },
        ]}
      />

      <header className="text-center">
        <div className="flex items-center justify-center gap-2">
          <h1 className="font-display text-[1.9rem] font-bold leading-[1.08] text-[#fffaf5] sm:text-[3.5rem]">
            You Are Effortlessly{' '}
            <span
              className="font-semibold italic text-[#fde047]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Beautiful
            </span>
          </h1>
          <img
            src={ASSETS.hanuman}
            alt="ছোট্ট হনুমানজি"
            className="hidden w-14 rotate-[6deg] drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)] sm:block"
          />
        </div>
        <p className="mt-1.5 text-sm font-medium text-[#ffe6df]/92 sm:mt-3 sm:text-xl">
          চতুর্থ উপহার — নিচের পাতাটা tap করে তুলে আমার মনের চিঠিটা পড়ে নাও।
        </p>
      </header>

      {/* Interactive Corner-Peeling Stamp Letter */}
      <div
        id="love-letter"
        className="relative mx-auto mt-5 max-w-2xl scroll-mt-28 overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-br from-[#be123c] via-[#9f1239] to-[#4c0519] p-5 shadow-[0_26px_65px_rgba(0,0,0,0.52)] sm:mt-10 sm:rounded-[26px] sm:p-10"
      >
        <div className="relative z-10 text-[#FAF7F2]">
          <p className="font-display text-2xl font-bold text-[#fde68a] sm:text-3xl">
            আমার প্রিয় গোলু,
          </p>

          <div className="mt-5 space-y-5 text-[1.22rem] font-medium leading-relaxed text-[#FAF7F2]/95 sm:text-[1.35rem]">
            <p>
              তুমি হয়তো নিজেও জানো না তুমি কতটা সুন্দর — শুধু সেজেগুজে থাকলেই নয়,
              ঘুমচোখে, অগোছালো চুলে, আর মন খুলে হাসার সময়ও তোমাকে দেখলে আমার চোখ সরে না।
            </p>
            <p>
              ২০২৬ সালে তুমিই ছিলে আমার প্রতিটা সপ্তাহের সবচেয়ে ভালো অংশ। তোমার গলার স্বর আমার সব ক্লান্তি মুহূর্তেই ভুলিয়ে দেয়।
            </p>
            <p>
              ২০২৭ সালে আমি আরও বেশি করে তোমার পাশে থাকবো, আরও শক্ত করে হাত ধরবো, আর বারবার মনে করিয়ে দেবো আমি তোমাকে কতটা ভালোবাসি।
            </p>
          </div>

          {goluNote && (
            <div className="mt-7 rounded-2xl bg-black/25 p-5">
              <span className="text-sm font-bold text-amber-200">
                গোলুর লেখা নোট বাবাইয়ের জন্য
              </span>
              <p className="mt-1 text-xl font-bold text-white">“{goluNote}”</p>
            </div>
          )}

          <div className="mt-7 flex items-center justify-between gap-3">
            <p className="font-display text-xl font-bold text-[#bae6fd] sm:text-2xl">
              চিরদিনের গর্বিত তোমার বাবাই
            </p>
            <img
              src={ASSETS.bearWingedHeart}
              alt="Bear peeking over a winged heart"
              className="h-16 w-16 shrink-0 rounded-2xl bg-white object-contain p-1 shadow-md sm:h-20 sm:w-20"
            />
          </div>
        </div>

        {/* Frosted Mint/Teal Corner-Peeling Cover Sheet */}
        {!peeled && (
          <button
            type="button"
            onClick={handlePeel}
            aria-label="ট্যাপ করে খামটি খুলে বাবাইয়ের ভালোবাসার চিঠি পড়ো"
            style={
              peeling
                ? {
                    animation:
                      'cornerPeelBack 620ms cubic-bezier(0.55, 0.055, 0.675, 0.19) forwards',
                  }
                : undefined
            }
            className="group absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#d9f4ec] via-[#9ad7cc] to-[#5aa8a4] p-8 text-center text-[#0a2d36] transition-transform duration-500 hover:scale-[1.01] cursor-pointer"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-[18px] border-2 border-dashed border-[#0a2d36]/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-28 w-28 bg-gradient-to-tr from-[#FAF7F2] via-[#ffffff] to-[#e2e8f0] shadow-[10px_-10px_28px_rgba(0,0,0,0.28)] transition-all duration-500 group-hover:h-36 group-hover:w-36"
              style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}
            />

            <img
              src={ASSETS.hanuman}
              alt="ছোট্ট হনুমানজি"
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-5 w-14 rotate-[6deg] drop-shadow-[0_6px_12px_rgba(0,0,0,0.28)] sm:w-18"
            />

            <span className="font-mono text-sm font-bold tracking-[0.18em] text-[#0f525e] sm:text-base">
              GOLU-র জন্য সিল করা
            </span>
            <span className="mt-2 font-display text-[3.8rem] font-bold leading-none text-[#0c3547] sm:mt-3 sm:text-[6rem]">
              ২০২৭
            </span>
            <span className="mt-4 inline-flex h-12 items-center justify-center rounded-2xl bg-[#0c3547] px-6 font-display text-lg font-bold text-[#FAF7F2] shadow-lg transition-transform duration-200 group-hover:scale-105 sm:mt-5 sm:h-14 sm:px-7 sm:text-xl">
              পাতা তুলে চিঠি পড়ো
            </span>
          </button>
        )}

        {peeled && (
          <button
            type="button"
            onClick={() => setPeeled(false)}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>আবার ঢেকে খুলে দেখো</span>
          </button>
        )}
      </div>

      {/* Tap-to-flip cards */}
      <section id="truth-cards" className="mt-10 scroll-mt-28 sm:mt-14">
        <h2 className="text-center font-display text-2xl font-bold text-[#fffaf5] sm:text-3xl">
          Tap Each Card For A Truth
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {LOVE_REASONS.map((item, idx) => {
            const isOpen = flipped.includes(idx);
            return (
              <button
                key={item.front}
                type="button"
                onClick={() => toggleFlip(idx)}
                className={`flex min-h-[168px] flex-col items-start justify-between rounded-[18px] border-2 p-6 text-left transition-all duration-300 active:scale-[0.98] cursor-pointer ${
                  isOpen
                    ? 'border-[#fde047] bg-[#6d090e]/92 text-white shadow-xl'
                    : 'border-[#fff9f0] bg-[#fbf4e9] text-[#6d0c13] shadow-lg hover:bg-white'
                }`}
              >
                <span
                  className={`text-sm font-bold ${
                    isOpen ? 'text-[#fde047]' : 'text-[#9f1218]'
                  }`}
                >
                  {isOpen ? `Truth 0${idx + 1} · Revealed` : `Card 0${idx + 1} · Tap to read`}
                </span>
                <p
                  className={`mt-3 ${
                    isOpen
                      ? 'text-[1.22rem] font-semibold leading-relaxed text-white'
                      : 'font-display text-[2rem] font-bold tracking-tight text-[#6d0c13]'
                  }`}
                >
                  {isOpen ? item.back : item.front}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <CertificateCard
        order={4}
        openedAtIso={openedAtIso}
        goluNote={goluNote}
        title="4th Gift Certificate"
        subtitle="চারটি উপহারই unlock করার এই স্মরণীয় মুহূর্তটি GOLU নাম, তারিখ ও exact time সহ save করে রাখো।"
      />

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => {
            triggerBurst('huge');
            onBack();
          }}
          className="h-15 w-full max-w-sm rounded-xl bg-[#fffaf5] px-8 font-display text-xl font-bold text-[#8f1116] shadow-xl transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          Back To All 4 Gifts
        </button>
      </div>
    </article>
  );
}
