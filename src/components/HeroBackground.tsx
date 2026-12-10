import React, { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  colorIndex: number;
  depth: number;
}

interface PulsePacket {
  waveIndex: number;
  t: number;
  speed: number;
  size: number;
  colorIndex: number;
}

interface GridPulse {
  axis: 'x' | 'y';
  trackIndex: number;
  t: number;
  speed: number;
  dir: 1 | -1;
  colorIndex: number;
  size: number;
}

// BRUCTA vibrant palette: Electric Blue (#2563EB), Cyan (#06B6D4), Emerald (#10B981)
const PULSE_COLORS = [
  { hex: '#2563EB', rgb: '37, 99, 235' },
  { hex: '#06B6D4', rgb: '6, 182, 212' },
  { hex: '#10B981', rgb: '16, 185, 129' },
] as const;

export const HeroBackground: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let phase = 0;

    let targetScroll = window.scrollY || 0;
    let smoothScroll = targetScroll;

    const pointer = { x: -9999, y: -9999, active: false };
    let nodes: NodePoint[] = [];

    const packets: PulsePacket[] = [
      { waveIndex: 0, t: 0.12, speed: 0.0022, size: 2.6, colorIndex: 0 },
      { waveIndex: 1, t: 0.45, speed: 0.0028, size: 3.0, colorIndex: 1 },
      { waveIndex: 2, t: 0.78, speed: 0.002, size: 2.5, colorIndex: 2 },
    ];

    const gridPulses: GridPulse[] = [
      { axis: 'x', trackIndex: 1, t: 0.08, speed: 0.0021, dir: 1, colorIndex: 0, size: 2.8 },
      { axis: 'x', trackIndex: 3, t: 0.62, speed: 0.0017, dir: -1, colorIndex: 1, size: 2.6 },
      { axis: 'x', trackIndex: 5, t: 0.34, speed: 0.0024, dir: 1, colorIndex: 2, size: 2.7 },
      { axis: 'x', trackIndex: 7, t: 0.85, speed: 0.0019, dir: -1, colorIndex: 0, size: 2.5 },
      { axis: 'x', trackIndex: 9, t: 0.22, speed: 0.0022, dir: 1, colorIndex: 1, size: 2.6 },
      { axis: 'y', trackIndex: -4, t: 0.15, speed: 0.0023, dir: 1, colorIndex: 1, size: 2.7 },
      { axis: 'y', trackIndex: -2, t: 0.74, speed: 0.0018, dir: -1, colorIndex: 2, size: 2.8 },
      { axis: 'y', trackIndex: 0, t: 0.42, speed: 0.002, dir: 1, colorIndex: 0, size: 2.6 },
      { axis: 'y', trackIndex: 2, t: 0.56, speed: 0.0025, dir: -1, colorIndex: 1, size: 2.7 },
      { axis: 'y', trackIndex: 4, t: 0.28, speed: 0.0019, dir: 1, colorIndex: 2, size: 2.5 },
    ];

    const buildNodes = () => {
      const count = width < 640 ? 12 : 20;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.24,
        radius: idx % 4 === 0 ? 2.4 : idx % 2 === 0 ? 1.8 : 1.3,
        colorIndex: idx % 3,
        depth: 0.45 + (idx % 5) * 0.16,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    const onScroll = () => {
      targetScroll = window.scrollY || 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const getWaveY = (x: number, wIdx: number, scrollBoost: number) => {
      const spread = 1 + scrollBoost * 0.35;
      const baseY = height * (0.22 + wIdx * 0.16);
      const amp = (26 + wIdx * 10) * spread;
      const freq = 0.0033 - wIdx * 0.00045;
      return (
        baseY +
        Math.sin(x * freq + phase * (1 + wIdx * 0.08) + wIdx * 1.25) * amp +
        Math.cos(x * freq * 0.55 - phase * 0.72) * (amp * 0.42)
      );
    };

    const drawLuminousDot = (
      x: number,
      y: number,
      radius: number,
      rgb: string,
      hex: string,
      emergeEase: number
    ) => {
      // Soft outer bloom
      const outerR = radius * (5.2 + emergeEase * 1.4);
      const grad = ctx.createRadialGradient(x, y, 0, x, y, outerR);
      grad.addColorStop(0, `rgba(${rgb}, 0.42)`);
      grad.addColorStop(0.42, `rgba(${rgb}, 0.16)`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, outerR, 0, Math.PI * 2);
      ctx.fill();

      // Inner halo
      ctx.fillStyle = `rgba(${rgb}, 0.35)`;
      ctx.beginPath();
      ctx.arc(x, y, radius * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Crisp vibrant core
      ctx.fillStyle = hex;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Specular center pinpoint
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.42, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawFrame = () => {
      rafId = 0;
      smoothScroll += (targetScroll - smoothScroll) * 0.09;
      const scrollNorm = Math.max(0, Math.min(1, smoothScroll / 520));
      const emergeEase = 1 - Math.pow(1 - scrollNorm, 2.2);

      if (auraRef.current) {
        const auraScale = 0.85 + emergeEase * 0.38;
        const auraOpacity = 0.38 + emergeEase * 0.62;
        auraRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${auraScale.toFixed(3)})`;
        auraRef.current.style.opacity = auraOpacity.toFixed(3);
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.43;

      // 1. Clean architectural precision grid
      const step = 64 * (1 + emergeEase * 0.08);
      ctx.strokeStyle = `rgba(29, 29, 31, ${(0.045 + emergeEase * 0.03).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      const offsetX = cx % step;
      const offsetY = (cy - smoothScroll * 0.12) % step;
      for (let gx = offsetX; gx < width; gx += step) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = offsetY; gy < height; gy += step) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // 1b. Vibrant Multi-Colored Luminous Pulses Traveling Along Grid Lines
      const colCount = Math.max(1, Math.floor(width / step));
      const rowCount = Math.max(1, Math.floor(height / step));

      for (let i = 0; i < gridPulses.length; i++) {
        const gp = gridPulses[i];
        const palette = PULSE_COLORS[gp.colorIndex];
        if (!prefersReduced) {
          gp.t += gp.speed * gp.dir * (1 + emergeEase * 0.45);
          if (gp.t > 1) gp.t -= 1;
          if (gp.t < 0) gp.t += 1;
        }

        const tailLen = 68;
        if (gp.axis === 'x') {
          const rowIdx = ((gp.trackIndex % rowCount) + rowCount) % rowCount;
          const gy = offsetY + rowIdx * step;
          if (gy < 0 || gy > height) continue;
          const px = gp.t * width;
          const tailStartX = px - gp.dir * tailLen;

          const trailGrad = ctx.createLinearGradient(tailStartX, gy, px, gy);
          trailGrad.addColorStop(0, `rgba(${palette.rgb}, 0)`);
          trailGrad.addColorStop(0.55, `rgba(${palette.rgb}, 0.25)`);
          trailGrad.addColorStop(1, `rgba(${palette.rgb}, 0.85)`);

          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(tailStartX, gy);
          ctx.lineTo(px, gy);
          ctx.stroke();

          drawLuminousDot(px, gy, gp.size, palette.rgb, palette.hex, emergeEase);
        } else {
          const centerCol = Math.floor((cx - offsetX) / step);
          const colIdx = Math.max(0, Math.min(colCount, centerCol + gp.trackIndex));
          const gx = offsetX + colIdx * step;
          if (gx < 0 || gx > width) continue;
          const py = gp.t * height;
          const tailStartY = py - gp.dir * tailLen;

          const trailGrad = ctx.createLinearGradient(gx, tailStartY, gx, py);
          trailGrad.addColorStop(0, `rgba(${palette.rgb}, 0)`);
          trailGrad.addColorStop(0.55, `rgba(${palette.rgb}, 0.25)`);
          trailGrad.addColorStop(1, `rgba(${palette.rgb}, 0.85)`);

          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(gx, tailStartY);
          ctx.lineTo(gx, py);
          ctx.stroke();

          drawLuminousDot(gx, py, gp.size, palette.rgb, palette.hex, emergeEase);
        }
      }

      // 2. Scroll-emerging architectural orbital rings
      const depthScale = 0.72 + emergeEase * 0.48;
      const ringAlphaBase = 0.07 + emergeEase * 0.2;
      const baseRadius = Math.min(width, height) * 0.44 * depthScale;

      ctx.save();
      ctx.translate(cx, cy);

      const rings = [
        { mult: 0.48, dash: [] as number[], width: 1.0, rot: phase * 0.15, alpha: ringAlphaBase * 0.65 },
        { mult: 0.72, dash: [6, 8], width: 1.15, rot: -phase * 0.22 - emergeEase * 0.6, alpha: ringAlphaBase * 0.9 },
        { mult: 0.98, dash: [] as number[], width: 1.25, rot: phase * 0.12 + emergeEase * 0.45, alpha: ringAlphaBase * 0.8 },
      ];

      for (let rIdx = 0; rIdx < rings.length; rIdx++) {
        const ring = rings[rIdx];
        ctx.save();
        ctx.rotate(ring.rot);
        ctx.setLineDash(ring.dash);
        ctx.strokeStyle =
          rIdx % 2 === 0
            ? `rgba(37, 99, 235, ${ring.alpha.toFixed(3)})`
            : `rgba(6, 182, 212, ${ring.alpha.toFixed(3)})`;
        ctx.lineWidth = ring.width;
        ctx.beginPath();
        ctx.arc(0, 0, baseRadius * ring.mult, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // 3. Architectural data waves with Electric Blue, Cyan & Emerald pulses
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const isPrimary = w === 1;
        const baseAlpha = isPrimary ? 0.14 + emergeEase * 0.16 : 0.08 + emergeEase * 0.11;
        const wavePalette = PULSE_COLORS[w % PULSE_COLORS.length];
        ctx.strokeStyle = `rgba(${wavePalette.rgb}, ${baseAlpha.toFixed(3)})`;
        ctx.lineWidth = isPrimary ? 1.4 : 1.0;

        for (let x = 0; x <= width; x += 28) {
          const y = getWaveY(x, w, emergeEase);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      for (let pIdx = 0; pIdx < packets.length; pIdx++) {
        const pkt = packets[pIdx];
        const palette = PULSE_COLORS[pkt.colorIndex];
        if (!prefersReduced) {
          pkt.t = (pkt.t + pkt.speed * (1 + emergeEase * 0.65)) % 1;
        }
        const px = pkt.t * width;
        const py = getWaveY(px, pkt.waveIndex, emergeEase);
        drawLuminousDot(px, py, pkt.size, palette.rgb, palette.hex, emergeEase);
      }

      // 4. Depth-projected telemetry nodes
      const maxDist = (width < 640 ? 115 : 155) * (1 + emergeEase * 0.15);
      const maxDistSq = maxDist * maxDist;
      const projected = nodes.map((n) => {
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 144 && distSq < 32400) {
              const inv = 0.26 / Math.sqrt(distSq);
              n.x += dx * inv;
              n.y += dy * inv;
            }
          }
        }

        const nodeScale = 1 + emergeEase * 0.26 * n.depth;
        return {
          px: cx + (n.x - cx) * nodeScale,
          py: cy + (n.y - cy) * nodeScale,
          node: n,
        };
      });

      ctx.lineWidth = 1;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        const paletteA = PULSE_COLORS[a.node.colorIndex];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const factor = 1 - Math.sqrt(distSq) / maxDist;
            const alpha = factor * (0.14 + emergeEase * 0.14);
            ctx.strokeStyle = `rgba(${paletteA.rgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }

        const dotAlpha = 0.42 + emergeEase * 0.28;
        ctx.fillStyle = `rgba(${paletteA.rgb}, ${dotAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(a.px, a.py, a.node.radius * (1 + emergeEase * 0.2), 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced && isVisible) {
        phase += 0.013;
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(wrapper);

    resize();
    drawFrame();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', onPointerLeave);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', onPointerLeave);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="sticky top-16 h-[calc(100vh-4rem)] min-h-[540px] max-h-[860px] w-full overflow-hidden">
        <div
          ref={auraRef}
          className="absolute left-1/2 top-[34%] w-[940px] h-[580px] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(37,99,235,0.14) 0%, rgba(6,182,212,0.09) 38%, rgba(16,185,129,0.04) 58%, rgba(255,255,255,0) 76%)',
            transform: 'translate3d(-50%, -50%, 0) scale(0.88)',
            opacity: 0.52,
          }}
        />

        <canvas ref={canvasRef} className="block w-full h-full" />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 38% at 50% 31%, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.12) 60%, rgba(255,255,255,0) 100%), linear-gradient(to bottom, rgba(255,255,255,0) 76%, rgba(255,255,255,0.96) 100%)',
          }}
        />
      </div>
    </div>
  );
};
