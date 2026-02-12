import { useEffect, useRef } from 'react';
import type { ThermodynamicsParameters } from '../../types/physics';

interface ThermodynamicsDemoCanvasProps {
  parameters: ThermodynamicsParameters;
  currentTime: number;
  isPlaying: boolean;
}

export function ThermodynamicsDemoCanvas({ parameters, currentTime, isPlaying }: ThermodynamicsDemoCanvasProps) {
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

    // Extract parameters with defaults
    const pressure = parameters.pressure ?? 101325; // Pa (1 atm)
    const volume = parameters.volume ?? 0.001; // m³
    const temperature = parameters.temperature ?? 300; // K

    // Animate piston position based on time (oscillating motion)
    const cycleTime = 12; // 12 second cycle
    const normalizedTime = (currentTime % cycleTime) / cycleTime;
    const oscillation = Math.sin(normalizedTime * 2 * Math.PI);
    
    // Piston dimensions
    const cylinderX = rect.width / 2 - 80;
    const cylinderY = rect.height / 2 - 60;
    const cylinderWidth = 160;
    const cylinderHeight = 120;
    
    // Piston position varies with oscillation
    const pistonOffset = oscillation * 30;
    const pistonX = cylinderX + cylinderWidth / 2 + pistonOffset;

    // Draw cylinder body
    ctx.strokeStyle = 'oklch(0.556 0 0)';
    ctx.lineWidth = 3;
    ctx.strokeRect(cylinderX, cylinderY, cylinderWidth, cylinderHeight);

    // Draw gas (color intensity varies with compression)
    const gasAlpha = 0.2 + (oscillation * 0.15);
    ctx.fillStyle = `oklch(0.6 0.118 184.704 / ${gasAlpha})`;
    ctx.fillRect(cylinderX + 2, cylinderY + 2, pistonX - cylinderX - 2, cylinderHeight - 4);

    // Draw piston
    ctx.fillStyle = 'oklch(0.646 0.222 41.116)';
    ctx.fillRect(pistonX - 5, cylinderY, 10, cylinderHeight);

    // Draw piston handle
    ctx.strokeStyle = 'oklch(0.556 0 0)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pistonX, cylinderY + cylinderHeight / 2);
    ctx.lineTo(pistonX + 40, cylinderY + cylinderHeight / 2);
    ctx.stroke();

    // Draw handle end
    ctx.fillStyle = 'oklch(0.556 0 0)';
    ctx.beginPath();
    ctx.arc(pistonX + 40, cylinderY + cylinderHeight / 2, 6, 0, 2 * Math.PI);
    ctx.fill();

    // Calculate relative volume change
    const relativeVolume = volume * (1 + oscillation * 0.3);
    const relativePressure = pressure * (1 - oscillation * 0.2);

    // Draw labels
    ctx.fillStyle = 'oklch(0.145 0 0)';
    ctx.font = '14px sans-serif';
    ctx.fillText(`Pressure: ${(relativePressure / 1000).toFixed(1)} kPa`, 40, 30);
    ctx.fillText(`Volume: ${(relativeVolume * 1000).toFixed(2)} L`, 40, 50);
    ctx.fillText(`Temperature: ${temperature.toFixed(1)} K`, 40, 70);

    // Draw process indicator
    ctx.font = '12px sans-serif';
    ctx.fillStyle = 'oklch(0.556 0 0)';
    const processText = oscillation > 0 ? '← Expansion' : '→ Compression';
    ctx.fillText(processText, rect.width - 140, rect.height - 20);

    // Draw particle motion indicators (simple dots moving)
    ctx.fillStyle = 'oklch(0.6 0.118 184.704)';
    const numParticles = 8;
    for (let i = 0; i < numParticles; i++) {
      const particlePhase = (normalizedTime + i / numParticles) % 1;
      const particleX = cylinderX + 10 + (pistonX - cylinderX - 20) * particlePhase;
      const particleY = cylinderY + 20 + (i % 3) * 30;
      ctx.beginPath();
      ctx.arc(particleX, particleY, 3, 0, 2 * Math.PI);
      ctx.fill();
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
