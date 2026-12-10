import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { useInvitation } from '../../context/InvitationContext';
import { useMediaQuery } from '../../lib/hooks';
import { cn } from '../../lib/cn';

interface Props {
  count?: number;
  className?: string;
  /** CSS custom property to read the colour from */
  colorVar?: string;
  /** Phones and tablets skip this canvas entirely. */
  desktopOnly?: boolean;
}

interface P {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
}

const COARSE = '(max-width: 767px), (pointer: coarse)';

/**
 * Drifting gold dust. One canvas, a pre-rendered sprite (no shadowBlur),
 * paused completely when off-screen, in a background tab, or when motion is reduced.
 */
export function Particles({ count = 46, className, colorVar = '--gold-light', desktopOnly = false }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const coarse = useMediaQuery(COARSE);
  const { theme } = useInvitation();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduce) return;
    const g = canvas.getContext('2d');
    if (!g) return;

    const isCoarse = window.matchMedia(COARSE).matches;
    const color = getComputedStyle(document.documentElement).getPropertyValue(colorVar).trim() || '#e4c27a';

    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const sg = sprite.getContext('2d')!;
    const grad = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, color);
    grad.addColorStop(0.18, color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    sg.fillStyle = grad;
    sg.fillRect(0, 0, 64, 64);

    let w = 0;
    let h = 0;
    let dpr = 1;
    let parts: P[] = [];
    let raf = 0;
    let running = false;
    let onScreen = false;
    let last = 0;

    const make = (): P => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 3.4,
      vx: (Math.random() - 0.5) * 0.1,
      vy: -(0.04 + Math.random() * 0.16),
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.8,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, rect.width < 768 ? 1.25 : 1.5);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const density = Math.min(1, (w * h) / (1200 * 800));
      const n = isCoarse ? Math.min(10, count) : Math.max(12, Math.round(count * density));
      parts = Array.from({ length: n }, make);
    };

    const frame = (t: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      if (isCoarse && t - last < 34) return;
      const dt = Math.min(48, t - last || 16);
      last = t;
      g.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx * dt * 0.06;
        p.y += p.vy * dt * 0.06;
        p.phase += p.speed * dt * 0.001;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        const tw = 0.5 + 0.5 * Math.sin(p.phase * 2.2);
        g.globalAlpha = 0.18 + tw * 0.5;
        const s = p.r * (2.2 + tw);
        g.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s);
      }
      g.globalAlpha = 1;
    };

    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      onScreen = !!e?.isIntersecting;
      if (onScreen && !document.hidden) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => {
      if (document.hidden) stop();
      else if (onScreen) start();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [count, reduce, colorVar, theme, desktopOnly, coarse]);

  if (reduce || (desktopOnly && coarse)) return null;

  // The canvas sticks to the viewport instead of spanning the whole section: a canvas thousands of
  // pixels tall exhausts mobile GPU memory and makes the browser skip painting the rest of the page.
  return (
    <div className={cn('pointer-events-none absolute inset-0', className)} aria-hidden="true">
      <canvas ref={ref} className="sticky top-0 h-full max-h-lvh w-full" />
    </div>
  );
}
