import { useEffect, useRef } from 'react';

interface LowerTerraceBandProps {
  copyright: string;
  securityNote: string;
}

/**
 * Dedicated full-bleed stepped slate-navy & brushed champagne-gold ridge footer band.
 * Because it lives in normal document flow below <main>, it can NEVER collide with or
 * obscure the hero text or onboarding card on short laptop or resized viewports.
 */
export function LowerTerraceBand({ copyright, securityNote }: LowerTerraceBandProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : 148;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const isCompact = w < 768;

      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const steps = 96;

      // Delicate floating champagne contour hairlines strictly inside top band margin
      for (let i = 0; i < 4; i += 1) {
        const t = i / 3;
        ctx.beginPath();
        for (let s = 0; s <= steps; s += 1) {
          const u = s / steps;
          const x = -w * 0.04 + u * w * 1.08;
          const dip = Math.sin(u * Math.PI * 1.18 + 0.1) * (isCompact ? 8 : 16);
          const y = 14 + t * 9 + dip * 0.55;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const lineGrad = ctx.createLinearGradient(0, 0, w * 0.85, 0);
        lineGrad.addColorStop(0, `rgba(184, 147, 82, ${(0.24 - t * 0.06).toFixed(3)})`);
        lineGrad.addColorStop(0.45, `rgba(196, 162, 101, ${(0.36 - t * 0.08).toFixed(3)})`);
        lineGrad.addColorStop(1, 'rgba(196, 162, 101, 0.06)');
        ctx.lineWidth = i === 0 ? 1.1 : 0.65;
        ctx.strokeStyle = lineGrad;
        ctx.stroke();
      }

      // Stepped matte slate-navy ridges with brushed champagne-gold edges
      const layerCount = isCompact ? 6 : 9;
      for (let i = 0; i < layerCount; i += 1) {
        const t = i / Math.max(1, layerCount - 1);
        const pts: Array<[number, number]> = [];
        for (let s = 0; s <= steps; s += 1) {
          const u = s / steps;
          const x = -w * 0.05 + u * w * 1.1;
          const leftLift = Math.exp(-Math.pow((u - 0.02) / 0.16, 2)) * (isCompact ? 20 : 34);
          const midSwell = Math.exp(-Math.pow((u - 0.34) / 0.24, 2)) * (isCompact ? 8 : 14);
          const rightLift = Math.exp(-Math.pow((u - 0.96) / 0.16, 2)) * (isCompact ? 22 : 42);
          const ripple = Math.sin(u * Math.PI * 2.15 - t * 0.22 + 0.35) * (isCompact ? 4 : 7 + t * 5);
          const base = 42 + t * (h - 22);
          const y =
            base -
            leftLift * (1 - t * 0.45) -
            midSwell * (1 - t * 0.5) -
            rightLift * (1 - t * 0.38) +
            ripple;
          pts.push([x, Math.max(2, y)]);
        }

        ctx.beginPath();
        for (let s = 0; s <= steps; s += 1) {
          if (s === 0) ctx.moveTo(pts[s][0], pts[s][1]);
          else ctx.lineTo(pts[s][0], pts[s][1]);
        }
        ctx.lineTo(w * 1.08, h + 10);
        ctx.lineTo(-w * 0.08, h + 10);
        ctx.closePath();

        const fillGrad = ctx.createLinearGradient(0, 0, w, h);
        const lift = 1 - t;
        const r = Math.round(16 + lift * 26);
        const g = Math.round(22 + lift * 28);
        const b = Math.round(34 + lift * 30);
        fillGrad.addColorStop(0, `rgb(${r + 8}, ${g + 8}, ${b + 8})`);
        fillGrad.addColorStop(0.32, `rgb(${r}, ${g}, ${b})`);
        fillGrad.addColorStop(0.68, `rgb(${Math.max(12, r - 6)}, ${Math.max(16, g - 5)}, ${Math.max(25, b - 4)})`);
        fillGrad.addColorStop(1, `rgb(${r + 4}, ${g + 4}, ${b + 6})`);
        ctx.fillStyle = fillGrad;
        ctx.fill();

        ctx.beginPath();
        for (let s = 0; s <= steps; s += 1) {
          if (s === 0) ctx.moveTo(pts[s][0], pts[s][1]);
          else ctx.lineTo(pts[s][0], pts[s][1]);
        }
        const isHero = i === 0 || i === 2 || i === 5 || i === 7;
        const alpha = isHero ? 0.9 - t * 0.24 : 0.42 - t * 0.14;
        const rimGrad = ctx.createLinearGradient(0, 0, w, 0);
        rimGrad.addColorStop(0, `rgba(218, 186, 124, ${(alpha * 0.95).toFixed(3)})`);
        rimGrad.addColorStop(0.2, `rgba(238, 210, 154, ${Math.min(1, alpha * 1.1).toFixed(3)})`);
        rimGrad.addColorStop(0.42, `rgba(184, 147, 82, ${(alpha * 0.68).toFixed(3)})`);
        rimGrad.addColorStop(0.72, `rgba(140, 114, 72, ${(alpha * 0.34).toFixed(3)})`);
        rimGrad.addColorStop(0.95, `rgba(224, 192, 132, ${(alpha * 0.85).toFixed(3)})`);
        rimGrad.addColorStop(1, `rgba(196, 162, 101, ${(alpha * 0.65).toFixed(3)})`);
        ctx.lineWidth = i === 0 ? 1.85 : isHero ? 1.2 : 0.78;
        ctx.strokeStyle = rimGrad;
        ctx.stroke();
      }
    };

    draw();
    window.addEventListener('resize', draw);
    const parent = canvas.parentElement;
    const ro = parent && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
    if (ro && parent) ro.observe(parent);

    return () => {
      window.removeEventListener('resize', draw);
      ro?.disconnect();
    };
  }, []);

  return (
    <footer className="relative z-10 w-full overflow-hidden pt-16 sm:pt-20 pb-5">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 text-xs text-[#E8E0D2] lg:px-10">
        <span>{copyright}</span>
        <span className="font-mono-tabular text-[#E8D0A0]">{securityNote}</span>
      </div>
    </footer>
  );
}
