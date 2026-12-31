import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  rotation: number;
  vRot: number;
  shape: 'ribbon' | 'heart' | 'spark';
  gravity: number;
}

interface ParticleCanvasProps {
  /** Incrementing signal triggers a celebration burst at center or custom coords */
  burstKey: number;
  intensity?: 'normal' | 'huge';
  originX?: number;
  originY?: number;
  colors?: string[];
}

const DEFAULT_COLORS = [
  '#38bdf8',
  '#818cf8',
  '#c084fc',
  '#fb7185',
  '#e11d48',
  '#fde68a',
  '#f8fafc',
];

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  const s = size * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(s, -s * 0.65, s * 1.6, s * 0.45, 0, s * 1.45);
  ctx.bezierCurveTo(-s * 1.6, s * 0.45, -s, -s * 0.65, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
}

export function ParticleCanvas({
  burstKey,
  intensity = 'normal',
  originX,
  originY,
  colors = DEFAULT_COLORS,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (burstKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const cx = originX ?? window.innerWidth * 0.5;
    const cy = originY ?? window.innerHeight * 0.45;
    const count = intensity === 'huge' ? 110 : 54;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed =
        intensity === 'huge'
          ? 4.2 + Math.random() * 11.5
          : 2.6 + Math.random() * 8.2;
      const shapes: Particle['shape'][] = ['ribbon', 'heart', 'spark'];
      const shape = shapes[i % 3 === 0 ? 1 : i % 2 === 0 ? 0 : 2];
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (intensity === 'huge' ? 4.8 : 3.2),
        size: shape === 'heart' ? 8 + Math.random() * 10 : 6 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.008 + Math.random() * 0.011,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        shape,
        gravity: shape === 'heart' ? 0.11 : 0.19,
      });
    }

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y > window.innerHeight + 60) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'heart') {
          drawHeart(ctx, p.size);
        } else if (p.shape === 'ribbon') {
          ctx.fillRect(-p.size * 0.85, -p.size * 0.28, p.size * 1.7, p.size * 0.56);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (list.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(tick);
    }

    return () => {
      // Allow remaining particles to fade cleanly without killing mid-burst
    };
  }, [burstKey, intensity, originX, originY, colors]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
