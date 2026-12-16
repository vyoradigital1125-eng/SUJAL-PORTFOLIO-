import React, { useEffect, useRef } from 'react';

interface SmokeBackgroundProps {
  variant?: 'hero' | 'closing';
  className?: string;
}

export default function SmokeBackground({
  variant = 'hero',
  className = '',
}: SmokeBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    // Sweeping luminous silk-like smoke ribbons matching the reference video (00:00 - 00:06)
    const drawSweepingRibbon = (
      time: number,
      side: 'left' | 'right',
      layer: number
    ) => {
      const t = time * 0.00045 + layer * 1.35;
      const isLeft = side === 'left';

      const startX = isLeft ? -width * 0.08 : width * 1.08;
      const startY = height * (0.82 - layer * 0.09);

      const cp1X = isLeft
        ? width * (0.14 + Math.sin(t) * 0.05)
        : width * (0.86 - Math.sin(t * 0.9) * 0.05);
      const cp1Y = height * (0.42 + Math.cos(t * 0.8) * 0.09);

      const cp2X = isLeft
        ? width * (0.28 + Math.cos(t * 0.7) * 0.06)
        : width * (0.72 - Math.cos(t * 0.75) * 0.06);
      const cp2Y = height * (0.68 + Math.sin(t * 1.1) * 0.08);

      const endX = isLeft
        ? width * (0.56 + Math.sin(t * 0.5) * 0.07)
        : width * (0.44 - Math.sin(t * 0.55) * 0.07);
      const endY = height * (1.06 - layer * 0.06);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);

      const grad = ctx.createLinearGradient(startX, startY, endX, endY);
      const peakAlpha = variant === 'hero' ? 0.24 - layer * 0.045 : 0.2 - layer * 0.04;
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.04)');
      grad.addColorStop(0.32, `rgba(245, 245, 245, ${peakAlpha})`);
      grad.addColorStop(0.68, `rgba(210, 210, 210, ${peakAlpha * 0.75})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = (variant === 'hero' ? 90 : 75) + layer * 28;
      ctx.lineCap = 'round';
      ctx.filter = `blur(${26 + layer * 8}px)`;
      ctx.stroke();

      // Secondary crisp luminous highlight core along the ribbon edge
      ctx.beginPath();
      ctx.moveTo(startX, startY - 12);
      ctx.bezierCurveTo(
        cp1X,
        cp1Y - 14,
        cp2X,
        cp2Y - 10,
        endX,
        endY - 8
      );
      const coreGrad = ctx.createLinearGradient(startX, startY, endX, endY);
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      coreGrad.addColorStop(0.38, `rgba(255, 255, 255, ${peakAlpha * 0.65})`);
      coreGrad.addColorStop(0.75, 'rgba(255, 255, 255, 0)');

      ctx.strokeStyle = coreGrad;
      ctx.lineWidth = 18 + layer * 6;
      ctx.filter = `blur(${12 + layer * 4}px)`;
      ctx.stroke();
      ctx.restore();
    };

    const drawSoftAmbientMist = (time: number) => {
      const t = time * 0.0003;
      const centers = [
        { x: width * (0.2 + Math.sin(t) * 0.04), y: height * 0.58, r: width * 0.26, a: 0.07 },
        { x: width * (0.8 + Math.cos(t * 0.8) * 0.04), y: height * 0.52, r: width * 0.28, a: 0.075 },
        { x: width * 0.5, y: height * (0.78 + Math.sin(t * 1.2) * 0.03), r: width * 0.34, a: 0.05 },
      ];

      for (const c of centers) {
        const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
        g.addColorStop(0, `rgba(255, 255, 255, ${c.a})`);
        g.addColorStop(0.5, `rgba(180, 180, 180, ${c.a * 0.45})`);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = (time: number) => {
      const effectiveTime = prefersReducedMotion ? 2400 : time;
      ctx.clearRect(0, 0, width, height);

      drawSoftAmbientMist(effectiveTime);

      for (let i = 0; i < 3; i++) {
        drawSweepingRibbon(effectiveTime, 'left', i);
        drawSweepingRibbon(effectiveTime, 'right', i);
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    animationFrameId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [variant]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/95" />
    </div>
  );
}
