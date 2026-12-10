import React, { useEffect, useRef } from 'react';

export const EcosystemWaveGrid: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = false;
    let time = 0;

    const cursor = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      strength: 0,
      targetStrength: 0,
    };

    const resize = () => {
      const parent = container.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = container.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        const nextX = e.clientX - rect.left;
        const nextY = e.clientY - rect.top;
        if (cursor.targetStrength === 0) {
          cursor.x = nextX;
          cursor.y = nextY;
        }
        cursor.vx = Math.max(-22, Math.min(22, nextX - cursor.targetX));
        cursor.vy = Math.max(-22, Math.min(22, nextY - cursor.targetY));
        cursor.targetX = nextX;
        cursor.targetY = nextY;
        cursor.targetStrength = 1;
      } else {
        cursor.targetStrength = 0;
      }
    };

    const onPointerLeave = () => {
      cursor.targetStrength = 0;
    };

    const drawMesh = () => {
      rafId = 0;
      cursor.x += (cursor.targetX - cursor.x) * 0.14;
      cursor.y += (cursor.targetY - cursor.y) * 0.14;
      cursor.strength += (cursor.targetStrength - cursor.strength) * 0.1;
      cursor.vx *= 0.9;
      cursor.vy *= 0.9;

      ctx.clearRect(0, 0, width, height);

      const cols = width < 640 ? 18 : 28;
      const rows = width < 640 ? 10 : 14;
      const colStep = width / cols;
      const rowStep = height / (rows + 1);
      const influenceRadius = width < 640 ? 150 : 220;
      const influenceSq = influenceRadius * influenceRadius;
      const hasCursor = cursor.strength > 0.015;

      const grid: { x: number; y: number; prox: number }[][] = [];

      for (let r = 0; r < rows; r++) {
        const rowPts: { x: number; y: number; prox: number }[] = [];
        const baseY = (r + 1) * rowStep;

        for (let c = 0; c <= cols; c++) {
          const baseX = c * colStep;
          const wave1 = Math.sin(baseX * 0.0085 + time * 1.1 + r * 0.42) * 10;
          const wave2 = Math.cos(baseX * 0.0042 - time * 0.72 + r * 0.28) * 6;
          let x = baseX;
          let y = baseY + wave1 + wave2;
          let prox = 0;

          if (hasCursor) {
            const dx = x - cursor.x;
            const dy = y - cursor.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < influenceSq) {
              const dist = Math.sqrt(distSq);
              const t = 1 - dist / influenceRadius;
              const falloff = t * t * cursor.strength;
              prox = falloff;
              const ripple = Math.sin(dist * 0.045 - time * 3.4) * 14 * falloff;
              const inv = 1 / (dist + 18);
              x += dx * inv * 12 * falloff + cursor.vx * 0.5 * falloff;
              y += dy * inv * 22 * falloff + cursor.vy * 0.6 * falloff + ripple;
            }
          }

          rowPts.push({ x, y, prox });
        }
        grid.push(rowPts);
      }

      // 1. Batched vertical cross-mesh ribs (single stroke call)
      ctx.beginPath();
      for (let c = 0; c <= cols; c += 2) {
        for (let r = 0; r < rows; r++) {
          const pt = grid[r][c];
          if (r === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
      }
      ctx.strokeStyle = 'rgba(71, 119, 158, 0.08)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // 2. Batched base horizontal wavy lines (2 strokes: Deep Navy + Steel Blue)
      for (let parity = 0; parity < 2; parity++) {
        ctx.beginPath();
        for (let r = parity; r < rows; r += 2) {
          const row = grid[r];
          ctx.moveTo(row[0].x, row[0].y);
          for (let c = 1; c <= cols; c++) {
            ctx.lineTo(row[c].x, row[c].y);
          }
        }
        ctx.strokeStyle = parity === 0 ? 'rgba(25, 56, 86, 0.16)' : 'rgba(71, 119, 158, 0.19)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // 3. Only draw highlighted reactive segments when cursor passes over
      if (hasCursor) {
        for (let r = 0; r < rows; r++) {
          const isDeepNavy = r % 2 === 0;
          const row = grid[r];

          for (let c = 0; c < cols; c++) {
            const p0 = row[c];
            const p1 = row[c + 1];
            const localProx = p0.prox > p1.prox ? p0.prox : p1.prox;
            if (localProx <= 0.04) continue;

            ctx.strokeStyle = isDeepNavy
              ? `rgba(25, 56, 86, ${(0.18 + localProx * 0.36).toFixed(3)})`
              : `rgba(71, 119, 158, ${(0.22 + localProx * 0.38).toFixed(3)})`;
            ctx.lineWidth = 1.3 + localProx * 0.9;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();

            if (localProx > 0.25 && c % 2 === 0) {
              ctx.fillStyle = isDeepNavy
                ? `rgba(25, 56, 86, ${(localProx * 0.65).toFixed(3)})`
                : `rgba(71, 119, 158, ${(localProx * 0.68).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(p0.x, p0.y, 1.5 + localProx * 1.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      if (!prefersReduced && isVisible) {
        time += 0.016;
        rafId = requestAnimationFrame(drawMesh);
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(drawMesh);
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
    observer.observe(container);

    resize();
    drawMesh();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', onPointerLeave);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 14%, rgba(255,255,255,0) 86%, rgba(255,255,255,0.92) 100%)',
        }}
      />
    </div>
  );
};
