import React, { useEffect, useRef } from 'react';

/* Premium motion layer: cursor glow (desktop), glass-card 3D tilt,
   magnetic pill buttons. Pointer-fine + no reduced-motion only.
   Transform/opacity only, rAF-throttled, listeners cleaned up. */
const PremiumMotion: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let raf = 0;
    let tx = -400, ty = -400, gx = -400, gy = -400;
    const glow = glowRef.current;

    const loop = () => {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      if (glow) glow.style.transform = `translate3d(${gx - 220}px, ${gy - 220}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    let tiltEl: HTMLElement | null = null;
    let magnetEl: HTMLElement | null = null;

    const resetTilt = () => {
      if (tiltEl) { tiltEl.style.removeProperty('--rx'); tiltEl.style.removeProperty('--ry'); tiltEl.classList.remove('tilting'); tiltEl = null; }
    };
    const resetMagnet = () => {
      if (magnetEl) { magnetEl.style.removeProperty('translate'); magnetEl = null; }
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      const target = e.target as HTMLElement;

      const card = target.closest?.('.glass-card') as HTMLElement | null;
      if (card !== tiltEl) { resetTilt(); tiltEl = card; }
      if (card) {
        const r = card.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty('--ry', `${(px * 5).toFixed(2)}deg`);
          card.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`);
          card.style.setProperty('--mx', `${((px + 0.5) * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${((py + 0.5) * 100).toFixed(1)}%`);
          card.classList.add('tilting');
        }
      }

      const btn = target.closest?.('a.shine, button.shine') as HTMLElement | null;
      if (btn !== magnetEl) { resetMagnet(); magnetEl = btn; }
      if (btn) {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        btn.style.translate = `${(dx * 0.14).toFixed(1)}px ${(dy * 0.22).toFixed(1)}px`;
      }
    };
    const onLeave = () => { resetTilt(); resetMagnet(); tx = -400; ty = -400; };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      resetTilt(); resetMagnet();
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
};

export default PremiumMotion;
