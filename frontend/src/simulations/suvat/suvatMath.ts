import type { SuvatParameters } from '../../types/physics';

export function calculateSuvatPosition(params: SuvatParameters, t: number): number {
  return params.initialVelocity * t + 0.5 * params.acceleration * t * t;
}

export function calculateSuvatVelocity(params: SuvatParameters, t: number): number {
  return params.initialVelocity + params.acceleration * t;
}

export function calculateSuvatAcceleration(params: SuvatParameters): number {
  return params.acceleration;
}

export function solveSuvat(params: SuvatParameters): {
  finalVelocity?: number;
  displacement?: number;
  time?: number;
} {
  const result: any = {};
  
  if (params.time && params.finalVelocity === undefined) {
    result.finalVelocity = params.initialVelocity + params.acceleration * params.time;
  }
  
  if (params.time && params.displacement === undefined) {
    result.displacement = params.initialVelocity * params.time + 0.5 * params.acceleration * params.time * params.time;
  }
  
  if (params.finalVelocity !== undefined && params.time === undefined) {
    result.time = (params.finalVelocity - params.initialVelocity) / params.acceleration;
  }
  
  return result;
}
