interface AuroraBackdropProps {
  mood?: 'default' | 'crimson' | 'lantern' | 'emerald' | 'celebration';
}

export function AuroraBackdrop({ mood = 'default' }: AuroraBackdropProps) {
  const palette =
    mood === 'lantern'
      ? {
          base: 'linear-gradient(155deg, #6f080d 0%, #8f1116 42%, #5e090c 78%, #3c0507 100%)',
          glow1: 'radial-gradient(circle, rgba(251,191,36,0.34) 0%, rgba(234,88,12,0.18) 46%, transparent 72%)',
          glow2: 'radial-gradient(circle, rgba(249,115,22,0.28) 0%, rgba(225,29,72,0.14) 48%, transparent 74%)',
        }
      : {
          base: 'linear-gradient(148deg, #b80f18 0%, #991016 42%, #750a0f 78%, #5b060a 100%)',
          glow1: 'radial-gradient(circle, rgba(255,214,205,0.26) 0%, rgba(251,113,133,0.14) 45%, transparent 72%)',
          glow2: 'radial-gradient(circle, rgba(251,191,36,0.18) 0%, rgba(220,38,38,0.12) 48%, transparent 74%)',
        };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-all duration-700"
      style={{ background: palette.base }}
    >
      {/* Top-right soft warm sunlit radial highlight (honoring puzzle poster reference) */}
      <div
        className="animate-aurora-1 absolute -top-[20%] -right-[16%] h-[68vmax] w-[68vmax] rounded-full blur-[72px]"
        style={{ background: palette.glow1 }}
      />
      {/* Lower-left warm golden-rose depth glow */}
      <div
        className="animate-aurora-2 absolute -bottom-[24%] -left-[16%] h-[62vmax] w-[62vmax] rounded-full blur-[80px]"
        style={{ background: palette.glow2 }}
      />

      {/* Subtle warm diagonal paper sheen */}
      <div
        className="animate-prism absolute top-[-20%] left-0 h-[140vh] w-[14vw] max-w-[140px]"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(255,244,230,0.12), rgba(253,224,71,0.08), transparent)',
          filter: 'blur(12px)',
        }}
      />

      {/* Delicate editorial print speckle texture */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), radial-gradient(rgba(0,0,0,0.6) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          backgroundPosition: '0 0, 21px 21px',
        }}
      />

      {/* Soft edge vignette for crisp white headline contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 32%, rgba(45,2,6,0.42) 100%)',
        }}
      />
    </div>
  );
}
