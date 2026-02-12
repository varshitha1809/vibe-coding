import { useEffect, useRef } from 'react';
import { calculateSuvatPosition } from './suvatMath';
import type { SuvatParameters } from '../../types/physics';

interface SuvatCanvasProps {
  parameters: SuvatParameters;
  currentTime: number;
  isPlaying: boolean;
}

export function SuvatCanvas({ parameters, currentTime, isPlaying }: SuvatCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Clear
    ctx.fillStyle = 'oklch(0.97 0 0)';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Calculate max displacement
    const maxTime = parameters.time || 10;
    const maxDisplacement = Math.abs(calculateSuvatPosition(parameters, maxTime));
    const scale = (rect.width - 80) / maxDisplacement;

    // Draw track
    const trackY = rect.height / 2;
    ctx.strokeStyle = 'oklch(0.556 0 0)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, trackY);
    ctx.lineTo(rect.width - 40, trackY);
    ctx.stroke();

    // Draw start marker
    ctx.fillStyle = 'oklch(0.556 0 0)';
    ctx.fillRect(38, trackY - 10, 4, 20);

    // Draw current position
    const currentPos = calculateSuvatPosition(parameters, currentTime);
    const screenX = 40 + currentPos * scale;

    // Draw object
    ctx.fillStyle = 'oklch(0.646 0.222 41.116)';
    ctx.fillRect(screenX - 15, trackY - 15, 30, 30);

    // Draw labels
    ctx.fillStyle = 'oklch(0.145 0 0)';
    ctx.font = '12px sans-serif';
    ctx.fillText(`Position: ${currentPos.toFixed(2)} m`, 40, 20);
    ctx.fillText(`Velocity: ${(parameters.initialVelocity + parameters.acceleration * currentTime).toFixed(2)} m/s`, 40, 35);
  }, [parameters, currentTime]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[300px]"
      style={{ display: 'block' }}
    />
  );
}
