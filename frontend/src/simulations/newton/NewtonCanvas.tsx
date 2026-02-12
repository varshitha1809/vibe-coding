import { useEffect, useRef } from 'react';
import { calculateNewtonPosition, calculateNewtonAcceleration } from './newtonMath';
import type { NewtonParameters } from '../../types/physics';

interface NewtonCanvasProps {
  parameters: NewtonParameters;
  currentTime: number;
  isPlaying: boolean;
}

export function NewtonCanvas({ parameters, currentTime, isPlaying }: NewtonCanvasProps) {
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

    // Calculate position
    const maxDisplacement = 100; // meters
    const scale = (rect.width - 80) / maxDisplacement;
    const currentPos = calculateNewtonPosition(parameters, currentTime);
    const acceleration = calculateNewtonAcceleration(parameters);

    // Draw surface
    const surfaceY = rect.height - 80;
    ctx.strokeStyle = 'oklch(0.556 0 0)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, surfaceY + 40);
    ctx.lineTo(rect.width, surfaceY + 40);
    ctx.stroke();

    // Draw block
    const blockX = 40 + Math.min(currentPos, maxDisplacement) * scale;
    const blockSize = 40;
    ctx.fillStyle = 'oklch(0.646 0.222 41.116)';
    ctx.fillRect(blockX - blockSize / 2, surfaceY, blockSize, blockSize);

    // Draw force arrow
    const arrowScale = 0.5;
    ctx.strokeStyle = 'oklch(0.6 0.118 184.704)';
    ctx.fillStyle = 'oklch(0.6 0.118 184.704)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(blockX + blockSize / 2, surfaceY + blockSize / 2);
    ctx.lineTo(blockX + blockSize / 2 + parameters.force * arrowScale, surfaceY + blockSize / 2);
    ctx.stroke();

    // Arrow head
    ctx.beginPath();
    ctx.moveTo(blockX + blockSize / 2 + parameters.force * arrowScale, surfaceY + blockSize / 2);
    ctx.lineTo(blockX + blockSize / 2 + parameters.force * arrowScale - 10, surfaceY + blockSize / 2 - 5);
    ctx.lineTo(blockX + blockSize / 2 + parameters.force * arrowScale - 10, surfaceY + blockSize / 2 + 5);
    ctx.closePath();
    ctx.fill();

    // Draw labels
    ctx.fillStyle = 'oklch(0.145 0 0)';
    ctx.font = '12px sans-serif';
    ctx.fillText(`Position: ${currentPos.toFixed(2)} m`, 40, 20);
    ctx.fillText(`Acceleration: ${acceleration.toFixed(2)} m/s²`, 40, 35);
    ctx.fillText(`Force: ${parameters.force} N`, 40, 50);
    if (parameters.frictionCoefficient) {
      ctx.fillText(`Friction: μ = ${parameters.frictionCoefficient}`, 40, 65);
    }
  }, [parameters, currentTime]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[300px]"
      style={{ display: 'block' }}
    />
  );
}
