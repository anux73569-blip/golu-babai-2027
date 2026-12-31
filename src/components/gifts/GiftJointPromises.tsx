import { Check } from 'lucide-react';
import { JOINT_PROMISES } from '../../data/gifts';
import { CertificateCard } from '../CertificateCard';
import { QuickJumpBar } from '../QuickJumpBar';
import { ASSETS } from '../../constants/assets';

interface GiftJointPromisesProps {
  openedAtIso?: string;
  grantedPromises: string[];
  onTogglePromise: (id: string) => void;
  onBack: () => void;
  triggerBurst: (intensity?: 'normal' | 'huge') => void;
}

export function GiftJointPromises({
  openedAtIso,
  grantedPromises,
  onTogglePromise,
  onBack,
  triggerBurst,
}: GiftJointPromisesProps) {
  const handleToggle = (id: string) => {
    const already = grantedPromises.includes(id);
    onTogglePromise(id);
    if (!already) {
      triggerBurst(
        grantedPromises.length + 1 === JOINT_PROMISES.length ? 'huge' : 'normal'
      );
    }
  };

  return (
    <article className="animate-fade-in relative z-10 mx-auto w-full max-w-5xl px-4 pb-16 pt-0 sm:px-8 sm:pb-20 sm:pt-2">
      <QuickJumpBar
        onBack={onBack}
        badge={`${grantedPromises.length} / ${JOINT_PROMISES.length} Granted`}
        items={[
          { label: 'প্রতিজ্ঞা 🤞', targetId: 'promises-list' },
          { label: 'সার্টিফিকেট', targetId: 'certificate-section-3' },
          { label: 'উপরে', targetId: 'top' },
        ]}
      />

      <header className="relative flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-2.5">
          <h1 className="font-display text-[2rem] font-bold leading-[1.08] text-[#fffaf5] sm:text-[3.5rem]">
            Our 2027{' '}
            <span
              className="font-semibold italic text-[#fde047]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Promises
            </span>
          </h1>
          <img
            src={ASSETS.hanuman}
            alt="ছোট্ট হনুমানজি"
            className="w-12 rotate-[6deg] drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)] sm:w-16"
          />
        </div>
        <div className="mt-3 flex items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/12 px-4 py-2.5 backdrop-blur-sm sm:mt-4">
          <img
            src={ASSETS.bearHeart}
            alt="Cute bear holding a heart"
            className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain p-0.5 shadow-sm sm:h-14 sm:w-14"
          />
          <p className="text-left text-sm font-semibold leading-snug text-[#fff5ef] sm:text-base">
            Babai তো সব promise-এ sign করে দিয়েছে — এবার Golu প্লিজ প্রতিটা card-এ tap করে তোমার sign দাও! ({grantedPromises.length}/{JOINT_PROMISES.length})
          </p>
        </div>
      </header>

      {/* Pinned perforated Joint Promise Cards */}
      <div id="promises-list" className="mt-5 grid scroll-mt-28 grid-cols-1 gap-5 sm:mt-10 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
        {JOINT_PROMISES.map((item) => {
          const isGranted = grantedPromises.includes(item.id);

          return (
            <div key={item.id} className="relative pt-5">
              {/* Pushpin on top of each card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 left-1/2 z-20 -translate-x-1/2 drop-shadow-[0_8px_10px_rgba(0,0,0,0.45)]"
              >
                <svg width="38" height="38" viewBox="0 0 64 64" fill="none">
                  <line
                    x1="32"
                    y1="38"
                    x2="32"
                    y2="56"
                    stroke="#e2e8f0"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <ellipse cx="32" cy="36" rx="15" ry="6.5" fill="#0f172a" />
                  <ellipse cx="32" cy="18" rx="16" ry="10" fill={item.pin} />
                  <ellipse
                    cx="27"
                    cy="15"
                    rx="5"
                    ry="2.5"
                    fill="rgba(255,255,255,0.75)"
                  />
                </svg>
              </div>

              <button
                type="button"
                onClick={() => handleToggle(item.id)}
                className={`stamp-perforated relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] px-6 pb-6 pt-9 text-left shadow-[0_22px_50px_rgba(0,0,0,0.48)] transition-all duration-300 cursor-pointer ${
                  isGranted
                    ? 'ring-2 ring-amber-200/75'
                    : 'hover:-translate-y-1.5 active:scale-[0.98]'
                }`}
                style={{
                  background: `linear-gradient(155deg, ${item.accent} 0%, #0f172a 145%)`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-5 bottom-[4.7rem] border-b-2 border-dashed border-white/30"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-white/80 tabular-nums">
                      {item.code}
                    </span>
                    <span className="font-display text-2xl font-bold text-white/45">
                      {item.number}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-[1.6rem] font-bold leading-snug text-white">
                    {item.title}
                  </h2>

                  <p className="mt-3 pb-7 text-base font-medium leading-relaxed text-white/88">
                    {item.detail}
                  </p>
                </div>

                {/* Dual status row: Babai already granted, now Golu's turn */}
                <div className="flex items-center justify-between gap-2 pt-3 text-base font-bold">
                  <span className="inline-flex items-center gap-1.5 text-emerald-200">
                    <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
                    <span>বাবাই: মঞ্জুর</span>
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      isGranted ? 'animate-stamp-pop text-amber-200' : 'text-white/90'
                    }`}
                  >
                    {isGranted ? (
                      <>
                        <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
                        <span>গোলু: মঞ্জুর</span>
                      </>
                    ) : (
                      <span>গোলু: সই করো →</span>
                    )}
                  </span>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Downloadable PNG Certificate #3 */}
      <CertificateCard
        order={3}
        openedAtIso={openedAtIso}
        grantedPromiseCount={grantedPromises.length}
        totalPromiseCount={JOINT_PROMISES.length}
        title="৩য় উপহারের প্রতিজ্ঞা সার্টিফিকেট"
        subtitle="বাবাই ও গোলুর দুজনের মঞ্জুর করা ২০২৭-এর যৌথ প্রতিজ্ঞাপত্রটি সঠিক তারিখ ও সময় সহ ডাউনলোড করে রাখো।"
      />

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={onBack}
          className="h-15 w-full max-w-sm rounded-xl bg-[#fffaf5] px-8 font-display text-xl font-bold text-[#8f1116] shadow-xl transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          Go To Final Gift →
        </button>
      </div>
    </article>
  );
}
