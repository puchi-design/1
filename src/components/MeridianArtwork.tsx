import { useEffect, useRef } from 'react';
import {
  COMMERCE_HUBS,
  CONTINENT_POLYGONS,
  SETTLEMENT_ROUTES,
  projectEquirectangular,
} from '../utils/geoData';

function drawUpperArch(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const steps = 96;
  const layerCount = 10;

  for (let i = 0; i < layerCount; i += 1) {
    const t = i / (layerCount - 1);
    const pts: Array<[number, number]> = [];
    for (let s = 0; s <= steps; s += 1) {
      const u = s / steps;
      const x = -w * 0.06 + u * w * 1.12;
      const arch = Math.sin(Math.min(1, Math.max(0, u * 1.06 - 0.03)) * Math.PI);
      const crest = Math.pow(arch, 1.3);
      const twist = Math.sin(u * Math.PI * 1.65 - 0.4 + t * 0.22) * (14 + t * 10);
      const bandWidth = 76 + Math.sin(u * Math.PI) * 58;
      const topY = h * 0.62 - crest * h * 0.48;
      const y = topY + t * bandWidth + twist + (u - 0.5) * h * 0.06;
      pts.push([x, y]);
    }

    if (i === 0) {
      ctx.save();
      ctx.beginPath();
      for (let s = 0; s <= steps; s += 1) {
        if (s === 0) ctx.moveTo(pts[s][0], pts[s][1]);
        else ctx.lineTo(pts[s][0], pts[s][1]);
      }
      for (let s = steps; s >= 0; s -= 1) {
        const u = s / steps;
        const innerLift = 84 + Math.sin(u * Math.PI) * 66;
        ctx.lineTo(pts[s][0], pts[s][1] + innerLift);
      }
      ctx.closePath();

      const ribbonGrad = ctx.createLinearGradient(0, h * 0.12, w * 0.9, h * 0.62);
      ribbonGrad.addColorStop(0, 'rgba(232, 224, 209, 0.72)');
      ribbonGrad.addColorStop(0.28, 'rgba(206, 194, 173, 0.78)');
      ribbonGrad.addColorStop(0.55, 'rgba(156, 146, 129, 0.72)');
      ribbonGrad.addColorStop(0.82, 'rgba(198, 186, 166, 0.65)');
      ribbonGrad.addColorStop(1, 'rgba(236, 229, 216, 0.45)');
      ctx.fillStyle = ribbonGrad;
      ctx.fill();
      ctx.restore();
    }

    ctx.beginPath();
    for (let s = 0; s <= steps; s += 1) {
      if (s === 0) ctx.moveTo(pts[s][0], pts[s][1]);
      else ctx.lineTo(pts[s][0], pts[s][1]);
    }

    const isRim = i === 0 || i === 1 || i === layerCount - 1;
    const strokeGrad = ctx.createLinearGradient(0, 0, w * 0.95, 0);
    if (isRim) {
      strokeGrad.addColorStop(0, 'rgba(196, 162, 101, 0.15)');
      strokeGrad.addColorStop(0.26, 'rgba(214, 180, 118, 0.72)');
      strokeGrad.addColorStop(0.52, 'rgba(240, 216, 168, 0.92)');
      strokeGrad.addColorStop(0.78, 'rgba(184, 147, 82, 0.62)');
      strokeGrad.addColorStop(1, 'rgba(196, 162, 101, 0.12)');
      ctx.lineWidth = i === 0 ? 1.85 : 1.05;
    } else {
      strokeGrad.addColorStop(0, 'rgba(140, 112, 68, 0.04)');
      strokeGrad.addColorStop(0.35, 'rgba(255, 248, 232, 0.28)');
      strokeGrad.addColorStop(0.65, 'rgba(196, 162, 101, 0.2)');
      strokeGrad.addColorStop(1, 'rgba(140, 112, 68, 0.04)');
      ctx.lineWidth = 0.7;
    }
    ctx.strokeStyle = strokeGrad;
    ctx.stroke();
  }
}

function drawGoldenGlobe(
  ctx: CanvasRenderingContext2D,
  gx: number,
  gy: number,
  radius: number,
) {
  const halo = ctx.createRadialGradient(gx, gy, radius * 0.88, gx, gy, radius * 1.2);
  halo.addColorStop(0, 'rgba(184, 147, 82, 0.24)');
  halo.addColorStop(0.55, 'rgba(184, 147, 82, 0.08)');
  halo.addColorStop(1, 'rgba(250, 247, 241, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(gx, gy, radius * 1.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(gx, gy, radius, 0, Math.PI * 2);

  const oceanGrad = ctx.createRadialGradient(
    gx - radius * 0.28,
    gy - radius * 0.36,
    radius * 0.08,
    gx,
    gy + radius * 0.06,
    radius * 1.05,
  );
  oceanGrad.addColorStop(0, '#5E5B54');
  oceanGrad.addColorStop(0.38, '#363A42');
  oceanGrad.addColorStop(0.75, '#1F2633');
  oceanGrad.addColorStop(1, '#141B27');
  ctx.fillStyle = oceanGrad;
  ctx.fill();

  ctx.clip();

  ctx.strokeStyle = 'rgba(232, 206, 154, 0.16)';
  ctx.lineWidth = 0.65;
  for (let lon = -150; lon <= 180; lon += 20) {
    ctx.beginPath();
    let started = false;
    for (let lat = -82; lat <= 82; lat += 4) {
      const p = projectEquirectangular(lon, lat, gx, gy, radius, 22, 26);
      if (p.z > 0) {
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else {
          ctx.lineTo(p.x, p.y);
        }
      } else {
        started = false;
      }
    }
    ctx.stroke();
  }

  for (let lat = -60; lat <= 60; lat += 20) {
    ctx.beginPath();
    let started = false;
    for (let lon = -180; lon <= 180; lon += 4) {
      const p = projectEquirectangular(lon, lat, gx, gy, radius, 22, 26);
      if (p.z > 0) {
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else {
          ctx.lineTo(p.x, p.y);
        }
      } else {
        started = false;
      }
    }
    ctx.stroke();
  }

  const goldFoil = ctx.createLinearGradient(
    gx - radius * 0.9,
    gy - radius * 0.85,
    gx + radius * 0.85,
    gy + radius * 0.9,
  );
  goldFoil.addColorStop(0, '#E9D1A3');
  goldFoil.addColorStop(0.28, '#CAA86B');
  goldFoil.addColorStop(0.55, '#E5C994');
  goldFoil.addColorStop(0.82, '#A68346');
  goldFoil.addColorStop(1, '#D6B77D');

  ctx.save();
  ctx.translate(1.5, 2);
  ctx.fillStyle = 'rgba(10, 14, 22, 0.45)';
  for (let i = 0; i < CONTINENT_POLYGONS.length; i += 1) {
    const poly = CONTINENT_POLYGONS[i];
    ctx.beginPath();
    let visible = 0;
    for (let k = 0; k < poly.length; k += 1) {
      const p = projectEquirectangular(poly[k][0], poly[k][1], gx, gy, radius, 22, 26);
      if (p.z > -0.15) visible += 1;
      if (k === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
    if (visible >= 2) ctx.fill();
  }
  ctx.restore();

  ctx.fillStyle = goldFoil;
  ctx.strokeStyle = 'rgba(255, 242, 206, 0.65)';
  ctx.lineWidth = 0.75;
  for (let i = 0; i < CONTINENT_POLYGONS.length; i += 1) {
    const poly = CONTINENT_POLYGONS[i];
    ctx.beginPath();
    let visible = 0;
    for (let k = 0; k < poly.length; k += 1) {
      const p = projectEquirectangular(poly[k][0], poly[k][1], gx, gy, radius, 22, 26);
      if (p.z > -0.2) visible += 1;
      if (k === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
    if (visible >= 2) {
      ctx.fill();
      ctx.stroke();
    }
  }

  const hubMap = new Map(
    COMMERCE_HUBS.map((h) => [
      h.id,
      projectEquirectangular(h.lon, h.lat, gx, gy, radius, 22, 26),
    ]),
  );

  ctx.lineWidth = 0.9;
  for (const [fromId, toId] of SETTLEMENT_ROUTES) {
    const a = hubMap.get(fromId);
    const b = hubMap.get(toId);
    if (!a || !b || a.z < -0.1 || b.z < -0.1) continue;
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2 - Math.hypot(b.x - a.x, b.y - a.y) * 0.22;

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(mx, my, b.x, b.y);
    ctx.strokeStyle = 'rgba(255, 240, 200, 0.56)';
    ctx.stroke();
  }

  for (const h of COMMERCE_HUBS) {
    const p = hubMap.get(h.id);
    if (!p || p.z < 0.05) continue;
    ctx.fillStyle = 'rgba(255, 244, 214, 0.36)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF7E4';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.75, 0, Math.PI * 2);
    ctx.fill();
  }

  const innerHighlight = ctx.createRadialGradient(
    gx - radius * 0.16,
    gy - radius * 0.22,
    radius * 0.65,
    gx,
    gy,
    radius,
  );
  innerHighlight.addColorStop(0, 'rgba(250, 240, 215, 0)');
  innerHighlight.addColorStop(0.8, 'rgba(220, 190, 130, 0.08)');
  innerHighlight.addColorStop(1, 'rgba(244, 224, 180, 0.48)');
  ctx.fillStyle = innerHighlight;
  ctx.fillRect(gx - radius, gy - radius, radius * 2, radius * 2);

  ctx.restore();

  const bezelGrad = ctx.createLinearGradient(gx - radius, gy - radius, gx + radius, gy + radius);
  bezelGrad.addColorStop(0, 'rgba(242, 222, 178, 0.92)');
  bezelGrad.addColorStop(0.45, 'rgba(184, 147, 82, 0.68)');
  bezelGrad.addColorStop(1, 'rgba(218, 186, 124, 0.45)');
  ctx.strokeStyle = bezelGrad;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(gx, gy, radius, 0, Math.PI * 2);
  ctx.stroke();
}

export function MeridianArtwork() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const draw = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const isCompact = w < 1024;

      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Warm porcelain ivory canvas
      const baseGrad = ctx.createLinearGradient(0, 0, w, h);
      baseGrad.addColorStop(0, '#FCF9F3');
      baseGrad.addColorStop(0.55, '#F8F4EC');
      baseGrad.addColorStop(1, '#F2ECE0');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle sunlit wash from top-left
      const sunWash = ctx.createRadialGradient(w * 0.22, h * 0.14, 10, w * 0.22, h * 0.14, w * 0.56);
      sunWash.addColorStop(0, 'rgba(255, 253, 248, 0.96)');
      sunWash.addColorStop(0.55, 'rgba(250, 244, 232, 0.3)');
      sunWash.addColorStop(1, 'rgba(248, 244, 236, 0)');
      ctx.fillStyle = sunWash;
      ctx.fillRect(0, 0, w, h);

      if (!isCompact) {
        drawUpperArch(ctx, w, h);

        const globeRadius = Math.min(w * 0.185, h * 0.31, 258);
        const gx = w * 0.525;
        const gy = Math.max(globeRadius + 24, h * 0.33);
        drawGoldenGlobe(ctx, gx, gy, globeRadius);

        // Soft porcelain clarity veil protecting left hero headline & metrics
        const clarityVeil = ctx.createRadialGradient(
          w * 0.24,
          h * 0.5,
          w * 0.08,
          w * 0.24,
          h * 0.5,
          w * 0.38,
        );
        clarityVeil.addColorStop(0, 'rgba(250, 247, 241, 0.99)');
        clarityVeil.addColorStop(0.58, 'rgba(250, 247, 241, 0.94)');
        clarityVeil.addColorStop(0.84, 'rgba(250, 247, 241, 0.62)');
        clarityVeil.addColorStop(1, 'rgba(250, 247, 241, 0)');
        ctx.fillStyle = clarityVeil;
        ctx.fillRect(0, 0, w * 0.66, h);
      } else {
        ctx.save();
        ctx.globalAlpha = 0.2;
        drawGoldenGlobe(ctx, w * 0.82, 128, Math.min(w * 0.36, 138));
        ctx.restore();

        const mobileVeil = ctx.createLinearGradient(0, 0, w * 0.95, 0);
        mobileVeil.addColorStop(0, 'rgba(250, 247, 241, 0.96)');
        mobileVeil.addColorStop(0.65, 'rgba(250, 247, 241, 0.78)');
        mobileVeil.addColorStop(1, 'rgba(250, 247, 241, 0.35)');
        ctx.fillStyle = mobileVeil;
        ctx.fillRect(0, 0, w, h * 0.65);
      }

      canvas.dataset.ready = 'true';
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
    <canvas
      ref={canvasRef}
      data-testid="meridian-artwork"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
