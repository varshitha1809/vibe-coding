import type { ScenarioType, ScenarioParameters, ProjectileParameters, SuvatParameters, NewtonParameters } from '../../types/physics';

export function getMaxTime(scenario: ScenarioType, parameters: ScenarioParameters): number {
  switch (scenario) {
    case 'projectile': {
      const p = parameters as ProjectileParameters;
      const angleRad = (p.angle * Math.PI) / 180;
      const vy0 = p.initialVelocity * Math.sin(angleRad);
      const timeToGround = (vy0 + Math.sqrt(vy0 * vy0 + 2 * p.gravity * p.initialHeight)) / p.gravity;
      return timeToGround;
    }
    case 'suvat': {
      const p = parameters as SuvatParameters;
      if (p.time) return p.time;
      if (p.finalVelocity !== undefined) {
        return Math.abs((p.finalVelocity - p.initialVelocity) / p.acceleration);
      }
      return 10; // Default
    }
    case 'newton': {
      return 10; // Default simulation time
    }
    default:
      return 10;
  }
}
