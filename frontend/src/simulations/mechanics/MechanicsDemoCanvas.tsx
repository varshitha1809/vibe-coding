import { useEffect, useRef } from 'react';
import type { MechanicsParameters } from '../../types/physics';

interface MechanicsDemoCanvasProps {
  parameters: MechanicsParameters;
  currentTime: number;
  isPlaying: boolean;
}

export function MechanicsDemoCanvas({ parameters, currentTime, isPlaying }: MechanicsDemoCanvasProps) {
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

    // Clear canvas
    ctx.fillStyle = 'oklch(0.97 0 0)';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Use velocity for horizontal motion, default to 10 m/s if not provided
    const velocity = parameters.velocity ?? 10;
    const mass = parameters.mass ?? 10;
    
    // Calculate kinetic energy
    const kineticEnergy = 0.5 * mass * velocity * velocity;

    // Calculate horizontal position based on time (looping motion)
    const maxDistance = rect.width - 120; // Leave padding
    const cycleTime = 10; // 10 second cycle
    const normalizedTime = (currentTime % cycleTime) / cycleTime;
    const blockX = 60 + normalizedTime * maxDistance;

    // Draw track
    const trackY = rect.height / 2;
    ctx.strokeStyle = 'oklch(0.556 0 0)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, trackY + 30);
    ctx.lineTo(rect.width - 40, trackY + 30);
    ctx.stroke();

    // Draw moving block
    const blockSize = 40;
    ctx.fillStyle = 'oklch(0.646 0.222 41.116)';
    ctx.fillRect(blockX - blockSize / 2, trackY - blockSize / 2, blockSize, blockSize);

    // Draw velocity vector
    const arrowLength = Math.min(velocity * 3, 60);
    ctx.strokeStyle = 'oklch(0.6 0.118 184.704)';
    ctx.fillStyle = 'oklch(0.6 0.118 184.704)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(blockX + blockSize / 2, trackY);
    ctx.lineTo(blockX + blockSize / 2 + arrowLength, trackY);
    ctx.stroke();

    // Arrow head
    ctx.beginPath();
    ctx.moveTo(blockX + blockSize / 2 + arrowLength, trackY);
    ctx.lineTo(blockX + blockSize / 2 + arrowLength - 8, trackY - 5);
    ctx.lineTo(blockX + blockSize / 2 + arrowLength - 8, trackY + 5);
    ctx.closePath();
    ctx.fill();

    // Draw labels
    ctx.fillStyle = 'oklch(0.145 0 0)';
    ctx.font = '14px sans-serif';
    ctx.fillText(`Mass: ${mass.toFixed(1)} kg`, 40, 30);
    ctx.fillText(`Velocity: ${velocity.toFixed(1)} m/s`, 40, 50);
    ctx.fillText(`Kinetic Energy: ${kineticEnergy.toFixed(1)} J`, 40, 70);

    // Draw motion indicator
    ctx.font = '12px sans-serif';
    ctx.fillStyle = 'oklch(0.556 0 0)';
    ctx.fillText('→ Horizontal Motion', rect.width - 160, rect.height - 20);

  }, [parameters, currentTime]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[300px]"
      style={{ display: 'block' }}
    />
  );
}
