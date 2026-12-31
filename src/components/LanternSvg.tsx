import { useId } from 'react';

interface LanternSvgProps {
  className?: string;
  label?: string;
  warmVariant?: 'orange' | 'crimson' | 'gold';
  fancy?: boolean;
}

export function LanternSvg({
  className = 'w-24 h-auto',
  label,
  warmVariant = 'orange',
  fancy = false,
}: LanternSvgProps) {
  const uid = useId();
  const gradId = `lantern-body-${uid}`;
  const glowId = `lantern-glow-${uid}`;
  const goldId = `lantern-gold-${uid}`;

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
      <svg viewBox={fancy ? '0 -12 140 232' : '0 0 140 180'} className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id={glowId} cx="50%" cy="62%" r="62%">
            <stop offset="0%" stopColor="#fef9c3" stopOpacity={fancy ? '1' : '0.92'} />
            <stop offset="44%" stopColor={midColor} stopOpacity={fancy ? '0.6' : '0.45'} />
            <stop offset="100%" stopColor={topColor} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={topColor} />
            <stop offset="44%" stopColor={midColor} />
            <stop offset="84%" stopColor={bottomColor} />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="50%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        {/* Ambient radial firelight */}
        <circle cx="70" cy="108" r={fancy ? 94 : 78} fill={`url(#${glowId})`} />

        {/* Fancy golden crown top cap */}
        {fancy && (
          <g>
            <path d="M52,24 Q70,6 88,24 Z" fill={`url(#${goldId})`} stroke="#78350f" strokeWidth="1.2" />
            <circle cx="70" cy="8" r="4" fill="#fef08a" />
            <ellipse cx="70" cy="27" rx="22" ry="5" fill="#92400e" />
          </g>
        )}

        {/* Ribbed Paper Sky Lantern Body */}
        <path
          d="M28,36 C6,54 14,126 42,150 L98,150 C126,126 134,54 112,36 Q70,12 28,36 Z"
          fill={`url(#${gradId})`}
          stroke={fancy ? '#fef08a' : 'none'}
          strokeWidth={fancy ? '1.8' : '0'}
          strokeOpacity="0.65"
        />

        {/* Vertical shade ribs */}
        <path
          d="M52,26 C40,60 44,118 54,150"
          fill="none"
          stroke={fancy ? 'rgba(180,83,9,0.32)' : 'rgba(154,52,18,0.2)'}
          strokeWidth="2.2"
        />
        <path
          d="M88,26 C100,60 96,118 86,150"
          fill="none"
          stroke={fancy ? 'rgba(180,83,9,0.32)' : 'rgba(154,52,18,0.2)'}
          strokeWidth="2.2"
        />

        {/* Curved horizontal paper ribs */}
        <path d="M18,62 Q70,74 122,62" fill="none" stroke="rgba(154,52,18,0.24)" strokeWidth="2.4" />
        <path d="M16,90 Q70,104 124,90" fill="none" stroke="rgba(154,52,18,0.24)" strokeWidth="2.4" />
        <path d="M22,118 Q70,130 118,118" fill="none" stroke="rgba(154,52,18,0.24)" strokeWidth="2.4" />

        {/* Fancy glowing heart & golden lotus dots printed on the lantern body */}
        {fancy && (
          <g>
            <path
              d="M70,104 C56,92 48,79 58,71 C64,66 68,72 70,76 C72,72 76,66 82,71 C92,79 84,92 70,104 Z"
              fill="#fef08a"
              stroke="#b45309"
              strokeWidth="1.5"
              opacity="0.92"
            />
            {[38, 102].map((cx) => (
              <circle key={cx} cx={cx} cy="86" r="3" fill="#fef9c3" opacity="0.8" />
            ))}
            <path
              d="M30,42 Q70,56 110,42"
              fill="none"
              stroke={`url(#${goldId})`}
              strokeWidth="3"
              opacity="0.85"
            />
          </g>
        )}

        {/* Scalloped ornate bottom rim */}
        <path
          d="M38,144 L102,144 L104,154 Q96,162 88,154 Q80,162 70,154 Q60,162 52,154 Q44,162 36,154 Z"
          fill={fancy ? '#7f1d1d' : '#881337'}
          stroke={fancy ? '#fde047' : 'none'}
          strokeWidth={fancy ? '1.4' : '0'}
        />

        {/* Bright inner flame flickering */}
        <g className="animate-flame">
          <ellipse cx="70" cy="147" rx={fancy ? 17 : 14} ry={fancy ? 9.5 : 8} fill="#fef08a" />
          <ellipse cx="70" cy="148" rx="8" ry="5" fill="#ffffff" />
        </g>

        {/* Fancy hanging golden silk tassel + charms + orbiting sparks */}
        {fancy && (
          <g>
            {/* Hanging strings */}
            <line x1="70" y1="158" x2="70" y2="174" stroke="#fde047" strokeWidth="2.5" />
            <circle cx="70" cy="176" r="4.5" fill="#f59e0b" stroke="#fef08a" strokeWidth="1.2" />
            <path
              d="M65,180 L61,208 L70,202 L79,208 L75,180 Z"
              fill="#e11d48"
              stroke="#fde047"
              strokeWidth="1.2"
            />
            <line x1="70" y1="181" x2="70" y2="202" stroke="#fef08a" strokeWidth="1.2" opacity="0.8" />
            {/* Side mini golden beads */}
            <line x1="46" y1="155" x2="43" y2="174" stroke="#fde047" strokeWidth="1.4" opacity="0.85" />
            <circle cx="43" cy="176" r="3" fill="#fef08a" />
            <line x1="94" y1="155" x2="97" y2="174" stroke="#fde047" strokeWidth="1.4" opacity="0.85" />
            <circle cx="97" cy="176" r="3" fill="#fef08a" />
            {/* Orbiting glowing 4-point sparkles */}
            {[
              [12, 48, 5],
              [128, 56, 6],
              [16, 128, 4.5],
              [124, 132, 5],
              [70, -4, 4.5],
            ].map(([sx, sy, r], idx) => (
              <circle
                key={idx}
                cx={sx}
                cy={sy}
                r={r}
                fill="#fef9c3"
                className="animate-twinkle"
                style={{ animationDelay: `${idx * 0.35}s` }}
              />
            ))}
          </g>
        )}

        {/* Default simple spark tail */}
        {!fancy && <circle cx="70" cy="166" r="2.6" fill="#fde047" opacity="0.85" />}
      </svg>

      {label && (
        <span className="pointer-events-none absolute top-[38%] max-w-[78%] truncate px-2 text-center font-display text-xs font-bold text-[#450a0a]">
          {label}
        </span>
      )}
    </div>
  );
}
