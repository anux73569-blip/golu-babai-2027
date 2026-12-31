import { useId } from 'react';

interface LanternSvgProps {
  className?: string;
  label?: string;
  warmVariant?: 'orange' | 'crimson' | 'gold';
}

export function LanternSvg({
  className = 'w-24 h-auto',
  label,
  warmVariant = 'orange',
}: LanternSvgProps) {
  const uid = useId();
  const gradId = `lantern-body-${uid}`;
  const glowId = `lantern-glow-${uid}`;

  const topColor =
    warmVariant === 'crimson'
      ? '#be123c'
      : warmVariant === 'gold'
      ? '#ea580c'
      : '#e11d48';
  const midColor =
    warmVariant === 'crimson'
      ? '#f43f5e'
      : warmVariant === 'gold'
      ? '#fbbf24'
      : '#fb923c';
  const bottomColor =
    warmVariant === 'crimson'
      ? '#fde047'
      : warmVariant === 'gold'
      ? '#fef9c3'
      : '#fde047';

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <svg viewBox="0 0 140 180" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id={glowId} cx="50%" cy="62%" r="58%">
            <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.92" />
            <stop offset="48%" stopColor={midColor} stopOpacity="0.45" />
            <stop offset="100%" stopColor={topColor} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={topColor} />
            <stop offset="46%" stopColor={midColor} />
            <stop offset="86%" stopColor={bottomColor} />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
        </defs>

        {/* Ambient radial firelight */}
        <circle cx="70" cy="108" r="78" fill={`url(#${glowId})`} />

        {/* Ribbed Paper Sky Lantern Body (matching attached Lantern Festival reference) */}
        <path
          d="M28,36 C6,54 14,126 42,150 L98,150 C126,126 134,54 112,36 Q70,12 28,36 Z"
          fill={`url(#${gradId})`}
        />

        {/* Subtle vertical shade ribs */}
        <path
          d="M52,26 C40,60 44,118 54,150"
          fill="none"
          stroke="rgba(154,52,18,0.2)"
          strokeWidth="2.2"
        />
        <path
          d="M88,26 C100,60 96,118 86,150"
          fill="none"
          stroke="rgba(154,52,18,0.2)"
          strokeWidth="2.2"
        />

        {/* Curved horizontal paper ribs */}
        <path d="M18,62 Q70,74 122,62" fill="none" stroke="rgba(154,52,18,0.22)" strokeWidth="2.4" />
        <path d="M16,90 Q70,104 124,90" fill="none" stroke="rgba(154,52,18,0.22)" strokeWidth="2.4" />
        <path d="M22,118 Q70,130 118,118" fill="none" stroke="rgba(154,52,18,0.22)" strokeWidth="2.4" />

        {/* Scalloped crimson bottom rim */}
        <path
          d="M38,144 L102,144 L104,154 Q96,162 88,154 Q80,162 70,154 Q60,162 52,154 Q44,162 36,154 Z"
          fill="#881337"
        />

        {/* Bright inner flame flickering */}
        <g className="animate-flame">
          <ellipse cx="70" cy="147" rx="14" ry="8" fill="#fef08a" />
          <ellipse cx="70" cy="148" rx="7" ry="4.5" fill="#ffffff" />
        </g>

        {/* Bottom glowing spark tail */}
        <circle cx="70" cy="166" r="2.6" fill="#fde047" opacity="0.85" />
      </svg>

      {label && (
        <span className="pointer-events-none absolute top-[38%] max-w-[78%] truncate px-2 text-center font-display text-xs font-bold text-[#450a0a]">
          {label}
        </span>
      )}
    </div>
  );
}
