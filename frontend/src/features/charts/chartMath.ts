import type { ScenarioType, ScenarioParameters, ProjectileParameters, SuvatParameters, NewtonParameters } from '../../types/physics';
import { calculateProjectilePosition, calculateProjectileVelocity, calculateProjectileAcceleration } from '../../simulations/projectile/projectileMath';
import { calculateSuvatPosition, calculateSuvatVelocity, calculateSuvatAcceleration } from '../../simulations/suvat/suvatMath';
import { calculateNewtonPosition, calculateNewtonVelocity, calculateNewtonAcceleration } from '../../simulations/newton/newtonMath';
import { getMaxTime } from '../../simulations/shared/timeCalculations';

interface ChartDataPoint {
  time: number;
  position: number;
  velocity: number;
  acceleration: number;
}

export function generateChartData(scenario: ScenarioType, parameters: ScenarioParameters): ChartDataPoint[] {
  const maxTime = getMaxTime(scenario, parameters);
  const points = 100;
  const dt = maxTime / points;
  const data: ChartDataPoint[] = [];

  for (let i = 0; i <= points; i++) {
    const t = i * dt;
    let position = 0;
    let velocity = 0;
    let acceleration = 0;

    switch (scenario) {
      case 'projectile': {
        const p = parameters as ProjectileParameters;
        const pos = calculateProjectilePosition(p, t);
        const vel = calculateProjectileVelocity(p, t);
        const acc = calculateProjectileAcceleration(p);
        position = pos.y;
        velocity = vel.vy;
        acceleration = acc.ay;
        break;
      }
      case 'suvat': {
        const p = parameters as SuvatParameters;
        position = calculateSuvatPosition(p, t);
        velocity = calculateSuvatVelocity(p, t);
        acceleration = calculateSuvatAcceleration(p);
        break;
      }
      case 'newton': {
        const p = parameters as NewtonParameters;
        position = calculateNewtonPosition(p, t);
        velocity = calculateNewtonVelocity(p, t);
        acceleration = calculateNewtonAcceleration(p);
        break;
      }
    }

    data.push({
      time: parseFloat(t.toFixed(2)),
      position: parseFloat(position.toFixed(2)),
      velocity: parseFloat(velocity.toFixed(2)),
      acceleration: parseFloat(acceleration.toFixed(2)),
    });
  }

  return data;
}
