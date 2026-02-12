import type { NewtonParameters } from '../../types/physics';

export function calculateNewtonAcceleration(params: NewtonParameters): number {
  const frictionForce = params.frictionCoefficient 
    ? params.frictionCoefficient * params.mass * 9.8 
    : 0;
  const netForce = params.force - frictionForce;
  return netForce / params.mass;
}

export function calculateNewtonPosition(params: NewtonParameters, t: number): number {
  const a = calculateNewtonAcceleration(params);
  const v0 = params.initialVelocity || 0;
  return v0 * t + 0.5 * a * t * t;
}

export function calculateNewtonVelocity(params: NewtonParameters, t: number): number {
  const a = calculateNewtonAcceleration(params);
  const v0 = params.initialVelocity || 0;
  return v0 + a * t;
}
