import { useEffect, useRef } from 'react';
import { useAnimationClock } from '../shared/useAnimationClock';
import { calculateProjectilePosition } from './projectileMath';
import type { ProjectileParameters } from '../../types/physics';

interface ProjectileCanvasProps {
  parameters: ProjectileParameters;
  currentTime: number;
  isPlaying: boolean;
}

export function ProjectileCanvas({ parameters, currentTime, isPlaying }: ProjectileCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.fillStyle = 'oklch(0.97 0 0)';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Calculate trajectory
    const angleRad = (parameters.angle * Math.PI) / 180;
    const vx = parameters.initialVelocity * Math.cos(angleRad);
    const vy0 = parameters.initialVelocity * Math.sin(angleRad);
    const maxTime = (vy0 + Math.sqrt(vy0 * vy0 + 2 * parameters.gravity * parameters.initialHeight)) / parameters.gravity;
    const maxRange = vx * maxTime;
    const maxHeight = parameters.initialHeight + (vy0 * vy0) / (2 * parameters.gravity);

    // Scale factors
    const padding = 40;
    const scaleX = (rect.width - 2 * padding) / maxRange;
    const scaleY = (rect.height - 2 * padding) / maxHeight;
    const scale = Math.min(scaleX, scaleY);

    // Draw ground
    ctx.strokeStyle = 'oklch(0.556 0 0)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, rect.height - padding);
    ctx.lineTo(rect.width - padding, rect.height - padding);
    ctx.stroke();

    // Draw trajectory path
    ctx.strokeStyle = 'oklch(0.708 0 0 / 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let t = 0; t <= maxTime; t += 0.05) {
      const pos = calculateProjectilePosition(parameters, t);
      if (pos.y < 0) break;
      const screenX = padding + pos.x * scale;
      const screenY = rect.height - padding - pos.y * scale;
      if (t === 0) {
        ctx.moveTo(screenX, screenY);
      } else {
        ctx.lineTo(screenX, screenY);
      }
    }
    ctx.stroke();

    // Draw current position
    const currentPos = calculateProjectilePosition(parameters, currentTime);
    if (currentPos.y >= 0) {
      const screenX = padding + currentPos.x * scale;
      const screenY = rect.height - padding - currentPos.y * scale;

      // Draw projectile
      ctx.fillStyle = 'oklch(0.646 0.222 41.116)';
      ctx.beginPath();
      ctx.arc(screenX, screenY, 8, 0, 2 * Math.PI);
      ctx.fill();

      // Draw velocity vector
      const vel = parameters.initialVelocity * Math.cos(angleRad);
      const velScale = 2;
      ctx.strokeStyle = 'oklch(0.6 0.118 184.704)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(screenX, screenY);
      ctx.lineTo(screenX + vel * velScale, screenY);
      ctx.stroke();
    }

    // Draw labels
    ctx.fillStyle = 'oklch(0.145 0 0)';
    ctx.font = '12px sans-serif';
    ctx.fillText(`x: ${currentPos.x.toFixed(1)} m`, padding, 20);
    ctx.fillText(`y: ${Math.max(0, currentPos.y).toFixed(1)} m`, padding, 35);
  }, [parameters, currentTime]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[300px]"
      style={{ display: 'block' }}
    />
  );
}
