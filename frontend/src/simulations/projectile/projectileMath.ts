import type { ProjectileParameters } from '../../types/physics';

export function calculateProjectilePosition(params: ProjectileParameters, t: number) {
  const angleRad = (params.angle * Math.PI) / 180;
  const vx = params.initialVelocity * Math.cos(angleRad);
  const vy0 = params.initialVelocity * Math.sin(angleRad);
  
  const x = vx * t;
  const y = params.initialHeight + vy0 * t - 0.5 * params.gravity * t * t;
  
  return { x, y };
}

export function calculateProjectileVelocity(params: ProjectileParameters, t: number) {
  const angleRad = (params.angle * Math.PI) / 180;
  const vx = params.initialVelocity * Math.cos(angleRad);
  const vy0 = params.initialVelocity * Math.sin(angleRad);
  const vy = vy0 - params.gravity * t;
  
  return { vx, vy, magnitude: Math.sqrt(vx * vx + vy * vy) };
}

export function calculateProjectileAcceleration(params: ProjectileParameters) {
  return { ax: 0, ay: -params.gravity };
}

export function calculateMaxHeight(params: ProjectileParameters): number {
  const angleRad = (params.angle * Math.PI) / 180;
  const vy0 = params.initialVelocity * Math.sin(angleRad);
  return params.initialHeight + (vy0 * vy0) / (2 * params.gravity);
}

export function calculateRange(params: ProjectileParameters): number {
  const angleRad = (params.angle * Math.PI) / 180;
  const vx = params.initialVelocity * Math.cos(angleRad);
  const vy0 = params.initialVelocity * Math.sin(angleRad);
  const timeToGround = (vy0 + Math.sqrt(vy0 * vy0 + 2 * params.gravity * params.initialHeight)) / params.gravity;
  return vx * timeToGround;
}

export function calculateTimeOfFlight(params: ProjectileParameters): number {
  const angleRad = (params.angle * Math.PI) / 180;
  const vy0 = params.initialVelocity * Math.sin(angleRad);
  return (vy0 + Math.sqrt(vy0 * vy0 + 2 * params.gravity * params.initialHeight)) / params.gravity;
}
