import React, { useEffect, useRef } from 'react';
import { useMultiplierAnimation } from '../hooks/useMultiplierAnimation';
import type { FrameTelemetry } from '../engine/demoGameEngine';

/**
 * Draws the detailed red Aviator monoplane/stunt plane at (x, y) rotated by angleRad.
 */
function drawAviatorPlane(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angleRad: number,
  propPhase: number,
  scale = 1
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleRad);
  ctx.scale(scale, scale);

  // Subtle ambient red under-glow beneath fuselage
  const glow = ctx.createRadialGradient(0, 4, 2, 0, 4, 38);
  glow.addColorStop(0, 'rgba(233, 30, 72, 0.35)');
  glow.addColorStop(1, 'rgba(233, 30, 72, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 4, 38, 0, Math.PI * 2);
  ctx.fill();

  // Rear tail fin (vertical stabilizer)
  ctx.fillStyle = '#C9123B';
  ctx.beginPath();
  ctx.moveTo(-36, -1);
  ctx.lineTo(-43, -15);
  ctx.lineTo(-33, -15);
  ctx.lineTo(-22, -2);
  ctx.closePath();
  ctx.fill();

  // Upper wing shadow
  ctx.fillStyle = '#AD0E31';
  ctx.beginPath();
  ctx.moveTo(-6, -3);
  ctx.lineTo(-16, -14);
  ctx.lineTo(10, -11);
  ctx.lineTo(14, -2);
  ctx.closePath();
  ctx.fill();

  // Main fuselage body (sleek crimson vintage racer silhouette)
  const bodyGrad = ctx.createLinearGradient(-38, -8, 36, 10);
  bodyGrad.addColorStop(0, '#C8113A');
  bodyGrad.addColorStop(0.5, '#F01D4C');
  bodyGrad.addColorStop(1, '#FF3B66');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-38, 0);
  ctx.quadraticCurveTo(-18, -6, 6, -6);
  ctx.quadraticCurveTo(28, -5, 38, 1);
  ctx.quadraticCurveTo(36, 9, 14, 10);
  ctx.quadraticCurveTo(-14, 10, -38, 3);
  ctx.closePath();
  ctx.fill();

  // Crisp white racing stripe along fuselage
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-28, 2);
  ctx.quadraticCurveTo(4, 2, 29, 2.5);
  ctx.stroke();

  // Cockpit windshield
  ctx.fillStyle = '#1C222D';
  ctx.beginPath();
  ctx.moveTo(2, -5.5);
  ctx.quadraticCurveTo(10, -11, 18, -5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Foreground lower swept wing
  const wingGrad = ctx.createLinearGradient(-10, 2, 16, 14);
  wingGrad.addColorStop(0, '#FF2E5B');
  wingGrad.addColorStop(1, '#B30D31');
  ctx.fillStyle = wingGrad;
  ctx.beginPath();
  ctx.moveTo(-2, 3);
  ctx.lineTo(-14, 14);
  ctx.lineTo(6, 13);
  ctx.lineTo(16, 4);
  ctx.closePath();
  ctx.fill();

  // Stylized red "X" emblem mark on tail (Aviator motif)
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-37, -11);
  ctx.lineTo(-32, -6);
  ctx.moveTo(-32, -11);
  ctx.lineTo(-37, -6);
  ctx.stroke();

  // Nose spinner cone
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(39, 1.5, 3, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Animated blurred propeller blades spinning at nose
  const bladeLen = 11 + Math.sin(propPhase * 22) * 5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(40, 1.5 - bladeLen);
  ctx.lineTo(40, 1.5 + bladeLen);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(40, -14);
  ctx.lineTo(40, 17);
  ctx.stroke();

  ctx.restore();
}

export const PlaneAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 900,
    height: 425,
    dpr: 1,
  });
  const bgRotationRef = useRef(0);
  const lastPlanePosRef = useRef<{ x: number; y: number; angle: number }>({
    x: 60,
    y: 360,
    angle: -0.22,
  });
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const updateDimensions = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(280, Math.floor(rect.width));
      const height = Math.max(220, Math.floor(rect.height));

      const prev = sizeRef.current;
      if (prev.width === width && prev.height === height && prev.dpr === dpr) {
        return;
      }

      sizeRef.current = { width, height, dpr };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    updateDimensions();

    let rafId = 0;
    const observer = new ResizeObserver(() => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateDimensions);
    });
    observer.observe(parent);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  useMultiplierAnimation((frame: FrameTelemetry) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height, dpr } = sizeRef.current;
    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Deep dark obsidian canvas background
    ctx.fillStyle = '#0D0E10';
    ctx.fillRect(0, 0, width, height);

    // 2. Signature radial sunburst rays anchored at bottom-left
    const rayOriginX = 0;
    const rayOriginY = height;
    const maxRadius = Math.hypot(width, height) * 1.15;

    if (!reducedMotionRef.current) {
      const rotSpeed = frame.gameStatus === 'FLYING' ? 0.0022 : 0.0005;
      bgRotationRef.current = (bgRotationRef.current + rotSpeed) % (Math.PI * 2);
    }

    const rayCount = 36;
    const sliceAngle = (Math.PI * 2) / rayCount;
    ctx.save();
    ctx.translate(rayOriginX, rayOriginY);
    ctx.rotate(bgRotationRef.current);
    for (let i = 0; i < rayCount; i++) {
      if (i % 2 === 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.022)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, maxRadius, i * sliceAngle, (i + 1) * sliceAngle);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();

    // 3. Subtle dark red / purple atmospheric center glow matching multiplier tier
    const glowCenterX = width * 0.52;
    const glowCenterY = height * 0.48;
    const glowRadius = Math.min(width, height) * 0.62;
    const ambient = ctx.createRadialGradient(
      glowCenterX,
      glowCenterY,
      10,
      glowCenterX,
      glowCenterY,
      glowRadius
    );

    if (frame.gameStatus === 'CRASHED') {
      ambient.addColorStop(0, 'rgba(233, 30, 72, 0.24)');
      ambient.addColorStop(0.55, 'rgba(130, 14, 42, 0.09)');
      ambient.addColorStop(1, 'rgba(13, 14, 16, 0)');
    } else if (frame.gameStatus === 'FLYING') {
      if (frame.rawMultiplier >= 10) {
        ambient.addColorStop(0, 'rgba(233, 30, 72, 0.28)');
        ambient.addColorStop(0.55, 'rgba(155, 89, 232, 0.14)');
        ambient.addColorStop(1, 'rgba(13, 14, 16, 0)');
      } else if (frame.rawMultiplier >= 2) {
        ambient.addColorStop(0, 'rgba(155, 89, 232, 0.24)');
        ambient.addColorStop(0.55, 'rgba(180, 26, 76, 0.11)');
        ambient.addColorStop(1, 'rgba(13, 14, 16, 0)');
      } else {
        ambient.addColorStop(0, 'rgba(33, 169, 239, 0.18)');
        ambient.addColorStop(0.55, 'rgba(155, 89, 232, 0.08)');
        ambient.addColorStop(1, 'rgba(13, 14, 16, 0)');
      }
    } else {
      ambient.addColorStop(0, 'rgba(155, 89, 232, 0.10)');
      ambient.addColorStop(0.6, 'rgba(233, 30, 72, 0.05)');
      ambient.addColorStop(1, 'rgba(13, 14, 16, 0)');
    }

    ctx.fillStyle = ambient;
    ctx.fillRect(0, 0, width, height);

    // 4. Coordinate border rails & animated tick dots along left and bottom edges
    const padLeft = Math.max(26, Math.round(width * 0.04));
    const padBottom = Math.max(24, Math.round(height * 0.075));
    const originX = padLeft;
    const originY = height - padBottom;

    // Subtle hairline axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(originX, 18);
    ctx.lineTo(originX, originY);
    ctx.lineTo(width - 18, originY);
    ctx.stroke();

    // Animated tick dots conveying flight speed
    const scrollPhase =
      frame.gameStatus === 'FLYING' && !reducedMotionRef.current
        ? (frame.flightElapsedSec * 32) % 36
        : 0;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    for (let x = originX + 36 - scrollPhase; x < width - 24; x += 36) {
      if (x >= originX + 6) {
        ctx.beginPath();
        ctx.arc(x, originY + 11, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
    for (let y = originY - 34 + scrollPhase; y > 22; y -= 34) {
      if (y <= originY - 6) {
        ctx.beginPath();
        ctx.arc(originX - 11, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. Active flight trajectory & red airplane
    const isSmall = width < 520;
    const planeScale = isSmall ? 0.72 : width < 760 ? 0.86 : 1.02;

    if (frame.gameStatus === 'FLYING') {
      const t = frame.flightElapsedSec;

      // Smooth asymptotic progress from bottom-left to upper-right cruise anchor
      const climbProgress = 1 - Math.exp(-t * 0.42);
      const cruiseBobY = reducedMotionRef.current
        ? 0
        : Math.sin(t * 2.15) * (height * 0.036) * Math.min(1, t / 3.5);
      const cruiseSwayX = reducedMotionRef.current
        ? 0
        : Math.cos(t * 1.45) * (width * 0.018) * Math.min(1, t / 3.5);

      const maxX = width * 0.80;
      const minY = height * 0.22;

      const planeX = originX + (maxX - originX) * climbProgress + cruiseSwayX;
      const planeY = originY - (originY - minY) * Math.pow(climbProgress, 1.18) + cruiseBobY;

      // Quadratic control point sits low-right so the trajectory bends upward steeply
      const ctrlX = originX + (planeX - originX) * 0.64;
      const ctrlY = originY - (originY - planeY) * 0.08;

      // Compute exact tangent angle at end of quadratic Bezier (t = 1)
      const dx = planeX - ctrlX;
      const dy = planeY - ctrlY;
      const tangentAngle = Math.atan2(dy, dx);
      const clampedAngle = Math.max(-0.52, Math.min(-0.08, tangentAngle * 0.78));

      lastPlanePosRef.current = { x: planeX, y: planeY, angle: clampedAngle };

      // Translucent red gradient area under curve
      const areaGrad = ctx.createLinearGradient(0, planeY, 0, originY);
      areaGrad.addColorStop(0, 'rgba(233, 30, 72, 0.42)');
      areaGrad.addColorStop(0.65, 'rgba(233, 30, 72, 0.16)');
      areaGrad.addColorStop(1, 'rgba(233, 30, 72, 0.02)');

      ctx.fillStyle = areaGrad;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, planeX, planeY);
      ctx.lineTo(planeX, originY);
      ctx.closePath();
      ctx.fill();

      // Subtle vertical fade line at plane X
      ctx.strokeStyle = 'rgba(233, 30, 72, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(planeX, planeY);
      ctx.lineTo(planeX, originY);
      ctx.stroke();

      // Glowing crimson trajectory curve stroke (fast dual-pass glow without heavy shadowBlur)
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(233, 30, 72, 0.28)';
      ctx.lineWidth = isSmall ? 8 : 10;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, planeX, planeY);
      ctx.stroke();

      ctx.strokeStyle = '#E91E48';
      ctx.lineWidth = isSmall ? 2.8 : 3.6;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, planeX, planeY);
      ctx.stroke();

      // Draw airplane right on the tip of the curve
      drawAviatorPlane(ctx, planeX + 6 * planeScale, planeY - 4 * planeScale, clampedAngle, t, planeScale);
    } else if (frame.gameStatus === 'CRASHED') {
      // Plane accelerates smoothly off the top-right screen on crash ("FLEW AWAY!")
      const ct = frame.crashElapsedSec;
      if (ct < 1.15 && !reducedMotionRef.current) {
        const flyDist = ct * ct * 980 + ct * 340;
        const start = lastPlanePosRef.current;
        const flyX = start.x + Math.cos(-0.42) * flyDist;
        const flyY = start.y + Math.sin(-0.42) * flyDist;
        const alpha = Math.max(0, 1 - ct / 0.95);
        ctx.save();
        ctx.globalAlpha = alpha;
        drawAviatorPlane(ctx, flyX, flyY, -0.45, ct * 2, planeScale);
        ctx.restore();
      }
    }

    ctx.restore();
  });

  return (
    <canvas
      ref={canvasRef}
      data-testid="aviator-canvas"
      className="block w-full h-full select-none pointer-events-none"
      aria-label="Aviator live flight trajectory animation canvas"
    />
  );
};
