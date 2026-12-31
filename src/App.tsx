import { useCallback, useEffect, useState } from 'react';
import { Lock, RotateCcw } from 'lucide-react';
import {
  GIFT_BOXES,
  LOVE_AGREEMENTS,
  STORAGE_KEY,
} from './data/gifts';
import { GiftBoxDesign, OpenOrder, VaultState } from './types';
import { AuroraBackdrop } from './components/AuroraBackdrop';
import { ParticleCanvas } from './components/ParticleCanvas';
import { PasscodeGate } from './components/PasscodeGate';
import { GiftBoxCard } from './components/GiftBoxCard';
import { AgreementModal } from './components/AgreementModal';
import { UnboxingStage } from './components/UnboxingStage';
import { GiftFirstWish } from './components/gifts/GiftFirstWish';
import { GiftWishLantern } from './components/gifts/GiftWishLantern';
import { GiftJointPromises } from './components/gifts/GiftJointPromises';
import { GiftLoveLetter } from './components/gifts/GiftLoveLetter';
import { ASSETS } from './constants/assets';

const INITIAL_STATE: VaultState = {
  unlocked: false,
  openedMap: {},
  openedAt: {},
  signedOrders: [],
  kissCount: 0,
  lanternWishCount: 0,
  wishGranted: false,
  grantedPromises: [],
  goluNote: '',
};

function loadVault(): VaultState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<VaultState>;
    return {
      unlocked: Boolean(parsed.unlocked),
      openedMap: parsed.openedMap ?? {},
      openedAt: parsed.openedAt ?? {},
      signedOrders: Array.isArray(parsed.signedOrders) ? parsed.signedOrders : [],
      kissCount: typeof parsed.kissCount === 'number' ? parsed.kissCount : 0,
      lanternWishCount:
        typeof parsed.lanternWishCount === 'number' ? parsed.lanternWishCount : 0,
      wishGranted: Boolean(parsed.wishGranted),
      grantedPromises: Array.isArray(parsed.grantedPromises)
        ? parsed.grantedPromises
        : [],
      goluNote: typeof parsed.goluNote === 'string' ? parsed.goluNote : '',
    };
  } catch {
    return INITIAL_STATE;
  }
}

export default function App() {
  const [vault, setVault] = useState<VaultState>(() => loadVault());
  const [activeOrder, setActiveOrder] = useState<OpenOrder | null>(null);
  const [pendingAgreement, setPendingAgreement] = useState<{
    box: GiftBoxDesign;
    order: 2 | 3 | 4;
  } | null>(null);
  const [unboxing, setUnboxing] = useState<{
    box: GiftBoxDesign;
    order: OpenOrder;
  } | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [burstIntensity, setBurstIntensity] = useState<'normal' | 'huge'>('normal');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(vault));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [vault]);

  const triggerBurst = useCallback((intensity: 'normal' | 'huge' = 'normal') => {
    setBurstIntensity(intensity);
    setBurstKey((k) => k + 1);
  }, []);

  const openedCount = Object.keys(vault.openedMap).length;
  const nextOrder = Math.min(4, openedCount + 1) as OpenOrder;

  const handleUnlock = () => {
    setVault((prev) => ({ ...prev, unlocked: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBox = (box: GiftBoxDesign) => {
    const existingOrder = vault.openedMap[box.id];
    if (existingOrder) {
      setActiveOrder(existingOrder);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const orderToAssign = nextOrder;

    // 1st click on ANY box is ALWAYS free
    if (orderToAssign === 1) {
      setUnboxing({ box, order: 1 });
      return;
    }

    // 2nd, 3rd, and 4th boxes require signing the playful love promise first
    setPendingAgreement({ box, order: orderToAssign as 2 | 3 | 4 });
  };

  const handleConfirmAgreement = (note?: string) => {
    if (!pendingAgreement) return;
    const { box, order } = pendingAgreement;
    setVault((prev) => ({
      ...prev,
      signedOrders: prev.signedOrders.includes(order)
        ? prev.signedOrders
        : [...prev.signedOrders, order],
      goluNote: note ?? prev.goluNote,
    }));
    setPendingAgreement(null);
    triggerBurst('normal');
    setUnboxing({ box, order });
  };

  const handleUnboxingComplete = useCallback(() => {
    if (!unboxing) return;
    const { box, order } = unboxing;
    const nowIso = new Date().toISOString();
    setVault((prev) => ({
      ...prev,
      openedMap: {
        ...prev.openedMap,
        [box.id]: order,
      },
      openedAt: {
        ...prev.openedAt,
        // Capture exact date & time when this gift was first opened
        [order]: prev.openedAt[order] ?? nowIso,
      },
    }));
    setUnboxing(null);
    setActiveOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [unboxing]);

  const handleBackToVault = () => {
    setActiveOrder(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddKisses = (amount: number) => {
    setVault((prev) => ({
      ...prev,
      kissCount: prev.kissCount + amount,
    }));
  };

  const handleWishLaunched = () => {
    setVault((prev) => ({
      ...prev,
      lanternWishCount: prev.lanternWishCount + 1,
      wishGranted: true,
    }));
  };

  const handleTogglePromise = (id: string) => {
    setVault((prev) => ({
      ...prev,
      grantedPromises: prev.grantedPromises.includes(id)
        ? prev.grantedPromises.filter((p) => p !== id)
        : [...prev.grantedPromises, id],
    }));
  };

  const handleReset = () => {
    setActiveOrder(null);
    setPendingAgreement(null);
    setUnboxing(null);
    setVault(INITIAL_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mood =
    activeOrder === 1
      ? 'celebration'
      : activeOrder === 2
      ? 'lantern'
      : activeOrder === 3
      ? 'emerald'
      : activeOrder === 4
      ? 'crimson'
      : 'default';

  return (
    <div className="relative min-h-[100svh] w-full overflow-x-hidden bg-[#8f1116] text-[#fffaf5]">
      <AuroraBackdrop mood={mood} />
      <ParticleCanvas burstKey={burstKey} intensity={burstIntensity} />

      {/* Passcode Screen */}
      {!vault.unlocked && (
        <main>
          <PasscodeGate onUnlock={handleUnlock} triggerBurst={triggerBurst} />
        </main>
      )}

      {/* Unlocked Experience */}
      {vault.unlocked && (
        <>
          <header className="sticky top-0 z-30 border-b border-white/15 bg-[#6d090e]/75 backdrop-blur-md">
            <div className="mx-auto flex h-15 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
              <button
                type="button"
                onClick={handleBackToVault}
                className="font-display text-xl font-bold tracking-tight text-[#fffaf5] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Golu <span className="text-[#fde047]">2027</span>
              </button>

              <div className="flex items-center gap-3 shrink-0">
                <span className="hidden text-base font-medium text-[#ffe6df]/90 sm:inline">
                  {openedCount} / 4 opened
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-white/12 px-3.5 text-base font-semibold text-white transition-colors hover:bg-white/22 whitespace-nowrap shrink-0 cursor-pointer"
                  title="Lock and replay from passcode screen"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Replay</span>
                </button>
              </div>
            </div>
          </header>

          <main>
            {activeOrder === null && (
              <section className="animate-fade-in relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-5 sm:px-8 sm:pb-20 sm:pt-14">
                <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                  {/* Interlocking White & Red Puzzle Pieces motif */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 280 96"
                    className="mb-2 h-14 w-44 drop-shadow-[0_14px_24px_rgba(30,0,4,0.38)] sm:mb-4 sm:h-20 sm:w-56"
                  >
                    {/* Left white puzzle piece: BABAI */}
                    <g transform="rotate(-6 74 48)">
                      <path
                        d="M22,22 H112 V38 C126,32 126,64 112,58 V76 H22 Z"
                        fill="#fff8f1"
                      />
                      <text
                        x="66"
                        y="55"
                        textAnchor="middle"
                        fill="#9f1218"
                        fontSize="18"
                        fontWeight="800"
                        fontFamily="Space Mono, monospace"
                      >
                        BABAI
                      </text>
                    </g>
                    {/* Right crimson puzzle piece: GOLU */}
                    <g transform="rotate(6 206 48)">
                      <path
                        d="M150,22 H248 V76 H150 V58 C136,64 136,32 150,38 Z"
                        fill="#dc2626"
                        stroke="#fff8f1"
                        strokeWidth="2.5"
                      />
                      <text
                        x="202"
                        y="55"
                        textAnchor="middle"
                        fill="#fff8f1"
                        fontSize="18"
                        fontWeight="800"
                        fontFamily="Space Mono, monospace"
                      >
                        GOLU
                      </text>
                    </g>
                  </svg>

                  <h1 className="font-display text-[2.05rem] font-bold leading-[1.08] tracking-tight text-[#fffaf5] sm:text-[3.7rem] lg:text-[4.25rem]">
                    Pick Your{' '}
                    <span
                      className="font-semibold italic text-[#fde047]"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      New Year
                    </span>{' '}
                    Gifts
                  </h1>

                  <p className="mt-2 max-w-2xl text-[0.98rem] font-medium leading-snug text-[#ffe6df]/92 sm:mt-4 sm:text-[1.32rem] sm:leading-relaxed">
                    {openedCount === 0
                      ? 'যেকোনো একটা box-এ tap করো — 1st gift সম্পূর্ণ FREE!'
                      : openedCount < 4
                      ? `আরও ${4 - openedCount}টি box sealed আছে। পরের উপহার খুলতে ছোট্ট promise-এ sign করো।`
                      : 'চারটি gift-ই খোলা শেষ! প্রতিটি উপহারে তোমার live certificate ready আছে!'}
                  </p>
                </div>

                {/* 2x2 grid on mobile so ALL 4 gifts fit above the fold! */}
                <div className="mt-6 grid grid-cols-2 gap-3.5 sm:mt-12 sm:gap-7 lg:grid-cols-4">
                  {GIFT_BOXES.map((box, index) => (
                    <GiftBoxCard
                      key={box.id}
                      box={box}
                      index={index}
                      openOrder={vault.openedMap[box.id]}
                      nextOrder={nextOrder}
                      onSelect={handleSelectBox}
                    />
                  ))}
                </div>

                <div className="relative mt-7 flex flex-col items-center gap-2.5 text-center text-sm font-medium text-[#ffe6df]/90 sm:mt-14 sm:gap-3 sm:text-base">
                  <div className="flex items-center justify-center gap-2.5 sm:gap-3.5">
                    <img
                      src={ASSETS.bearGiftBox}
                      alt="Bear popping out of a gift box"
                      className="h-12 w-12 shrink-0 rounded-2xl bg-white object-contain p-0.5 shadow-[0_8px_16px_rgba(0,0,0,0.35)] sm:h-14 sm:w-14"
                    />
                    <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-black/25 px-4 py-1.5 backdrop-blur-sm sm:gap-2 sm:px-5 sm:py-2">
                      <span>From Babai</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-bold text-[#fde047]">
                        {vault.kissCount.toLocaleString()} KISSES
                      </span>
                    </div>
                    <img
                      src={ASSETS.hanuman}
                      alt="ছোট্ট হনুমানজি"
                      className="h-12 w-auto shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)] sm:h-14"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#ffe6df]/80 underline-offset-4 hover:text-white hover:underline cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lock back with passcode</span>
                  </button>
                </div>
              </section>
            )}

            {/* 1st Opened Gift: Free Happy New Year 2027 Wish & 1,000 Kisses */}
            {activeOrder === 1 && (
              <GiftFirstWish
                kissCount={vault.kissCount}
                openedAtIso={vault.openedAt[1]}
                onAddKisses={handleAddKisses}
                onBack={handleBackToVault}
                triggerBurst={triggerBurst}
              />
            )}

            {/* 2nd Opened Gift: Wish Lantern (Bottom-Right -> Curl -> Top-Left + God Choto Bandor Popup) */}
            {activeOrder === 2 && (
              <GiftWishLantern
                openedAtIso={vault.openedAt[2]}
                wishCount={vault.lanternWishCount}
                wishGranted={vault.wishGranted}
                onWishLaunched={handleWishLaunched}
                onBack={handleBackToVault}
                triggerBurst={triggerBurst}
              />
            )}

            {/* 3rd Opened Gift: Joint 2027 Promises Checklist */}
            {activeOrder === 3 && (
              <GiftJointPromises
                openedAtIso={vault.openedAt[3]}
                grantedPromises={vault.grantedPromises}
                onTogglePromise={handleTogglePromise}
                onBack={handleBackToVault}
                triggerBurst={triggerBurst}
              />
            )}

            {/* 4th Opened Gift: Corner-Peeling Love Letter & Final Keepsake */}
            {activeOrder === 4 && (
              <GiftLoveLetter
                openedAtIso={vault.openedAt[4]}
                goluNote={vault.goluNote}
                onBack={handleBackToVault}
                triggerBurst={triggerBurst}
              />
            )}
          </main>
        </>
      )}

      {pendingAgreement && (
        <AgreementModal
          agreement={LOVE_AGREEMENTS[pendingAgreement.order]}
          order={pendingAgreement.order}
          onClose={() => setPendingAgreement(null)}
          onConfirm={handleConfirmAgreement}
        />
      )}

      {unboxing && (
        <UnboxingStage
          box={unboxing.box}
          order={unboxing.order}
          onComplete={handleUnboxingComplete}
          triggerBurst={triggerBurst}
        />
      )}
    </div>
  );
}
