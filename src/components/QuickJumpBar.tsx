import { ArrowLeft } from 'lucide-react';

export interface JumpItem {
  label: string;
  targetId: string;
}

interface QuickJumpBarProps {
  items: JumpItem[];
  onBack: () => void;
  badge?: string;
}

export function QuickJumpBar({ items, onBack, badge }: QuickJumpBarProps) {
  const scrollTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="sticky top-[60px] z-20 -mx-4 mb-4 border-b border-white/15 bg-[#5e070c]/88 px-3 py-2 backdrop-blur-md sm:-mx-8 sm:mb-6 sm:px-6">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-lg border border-white/25 bg-white/14 px-2.5 text-sm font-bold text-white transition-colors hover:bg-white/24 cursor-pointer sm:px-3.5 sm:text-base"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>সব উপহার</span>
        </button>

        {items.map((item) => (
          <button
            key={item.targetId}
            type="button"
            onClick={() => scrollTo(item.targetId)}
            className="inline-flex min-h-[38px] shrink-0 items-center rounded-lg border border-[#fde047]/30 bg-[#fde047]/14 px-2.5 text-sm font-bold text-[#fef3c7] transition-colors hover:bg-[#fde047]/28 cursor-pointer sm:px-3.5 sm:text-base"
          >
            {item.label}
          </button>
        ))}

        {badge && (
          <span className="ml-auto hidden shrink-0 text-sm font-bold text-[#fde047] md:inline">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}
