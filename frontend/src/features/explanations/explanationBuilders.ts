import type { ScenarioType, ScenarioParameters, ProjectileParameters, SuvatParameters, NewtonParameters } from '../../types/physics';
import { calculateMaxHeight, calculateRange, calculateTimeOfFlight } from '../../simulations/projectile/projectileMath';
import { solveSuvat } from '../../simulations/suvat/suvatMath';
import { calculateNewtonAcceleration } from '../../simulations/newton/newtonMath';

interface ExplanationStep {
  title: string;
  description: string;
  equation?: string;
  substitution?: string;
  result?: string;
}

interface Explanation {
  steps: ExplanationStep[];
}

export function generateExplanation(scenario: ScenarioType, parameters: ScenarioParameters): Explanation {
  switch (scenario) {
    case 'projectile':
      return generateProjectileExplanation(parameters as ProjectileParameters);
    case 'suvat':
      return generateSuvatExplanation(parameters as SuvatParameters);
    case 'newton':
      return generateNewtonExplanation(parameters as NewtonParameters);
    default:
      return { steps: [] };
  }
}

function generateProjectileExplanation(params: ProjectileParameters): Explanation {
  const maxHeight = calculateMaxHeight(params);
  const range = calculateRange(params);
  const timeOfFlight = calculateTimeOfFlight(params);
  const angleRad = (params.angle * Math.PI) / 180;

  return {
    steps: [
      {
        title: 'Identify Given Values',
        description: 'Extract the known parameters from the problem.',
        result: `v₀ = ${params.initialVelocity} m/s, θ = ${params.angle}°, h₀ = ${params.initialHeight} m, g = ${params.gravity} m/s²`,
      },
      {
        title: 'Calculate Velocity Components',
        description: 'Break down the initial velocity into horizontal and vertical components.',
        equation: 'vₓ = v₀ × cos(θ), vᵧ = v₀ × sin(θ)',
        substitution: `vₓ = ${params.initialVelocity} × cos(${params.angle}°) = ${(params.initialVelocity * Math.cos(angleRad)).toFixed(2)} m/s\nvᵧ = ${params.initialVelocity} × sin(${params.angle}°) = ${(params.initialVelocity * Math.sin(angleRad)).toFixed(2)} m/s`,
      },
      {
        title: 'Calculate Maximum Height',
        description: 'Find the highest point of the trajectory using the vertical velocity component.',
        equation: 'h_max = h₀ + (vᵧ²) / (2g)',
        substitution: `h_max = ${params.initialHeight} + (${(params.initialVelocity * Math.sin(angleRad)).toFixed(2)}²) / (2 × ${params.gravity})`,
        result: `Maximum Height = ${maxHeight.toFixed(2)} m`,
      },
      {
        title: 'Calculate Time of Flight',
        description: 'Determine how long the projectile stays in the air.',
        equation: 't = (vᵧ + √(vᵧ² + 2gh₀)) / g',
        result: `Time of Flight = ${timeOfFlight.toFixed(2)} s`,
      },
      {
        title: 'Calculate Range',
        description: 'Find the horizontal distance traveled.',
        equation: 'R = vₓ × t',
        substitution: `R = ${(params.initialVelocity * Math.cos(angleRad)).toFixed(2)} × ${timeOfFlight.toFixed(2)}`,
        result: `Range = ${range.toFixed(2)} m`,
      },
    ],
  };
}

function generateSuvatExplanation(params: SuvatParameters): Explanation {
  const solved = solveSuvat(params);

  return {
    steps: [
      {
        title: 'Identify Given Values',
        description: 'List the known SUVAT parameters.',
        result: `u = ${params.initialVelocity} m/s, a = ${params.acceleration} m/s²${params.time ? `, t = ${params.time} s` : ''}`,
      },
      {
        title: 'Select Appropriate Equation',
        description: 'Choose the SUVAT equation that relates the known and unknown variables.',
        equation: params.time ? 'v = u + at' : 's = ut + ½at²',
      },
      {
        title: 'Substitute Values',
        description: 'Plug in the known values into the equation.',
        substitution: params.time 
          ? `v = ${params.initialVelocity} + (${params.acceleration} × ${params.time})`
          : `s = ${params.initialVelocity}t + ½(${params.acceleration})t²`,
      },
      {
        title: 'Calculate Result',
        description: 'Solve for the unknown variable.',
        result: solved.finalVelocity 
          ? `Final Velocity = ${solved.finalVelocity.toFixed(2)} m/s`
          : solved.displacement 
          ? `Displacement = ${solved.displacement.toFixed(2)} m`
          : `Time = ${solved.time?.toFixed(2)} s`,
      },
    ],
  };
}

function generateNewtonExplanation(params: NewtonParameters): Explanation {
  const acceleration = calculateNewtonAcceleration(params);
  const frictionForce = params.frictionCoefficient 
    ? params.frictionCoefficient * params.mass * 9.8 
    : 0;

  return {
    steps: [
      {
        title: 'Identify Given Values',
        description: 'Extract the known parameters.',
        result: `m = ${params.mass} kg, F = ${params.force} N${params.frictionCoefficient ? `, μ = ${params.frictionCoefficient}` : ''}`,
      },
      {
        title: 'Calculate Friction Force',
        description: params.frictionCoefficient 
          ? 'Determine the friction force opposing motion.'
          : 'No friction in this scenario.',
        equation: params.frictionCoefficient ? 'f = μ × m × g' : undefined,
        substitution: params.frictionCoefficient 
          ? `f = ${params.frictionCoefficient} × ${params.mass} × 9.8 = ${frictionForce.toFixed(2)} N`
          : undefined,
      },
      {
        title: 'Calculate Net Force',
        description: 'Find the total force acting on the object.',
        equation: 'F_net = F - f',
        substitution: `F_net = ${params.force} - ${frictionForce.toFixed(2)} = ${(params.force - frictionForce).toFixed(2)} N`,
      },
      {
        title: 'Apply Newton\'s Second Law',
        description: 'Use F = ma to find acceleration.',
        equation: 'a = F_net / m',
        substitution: `a = ${(params.force - frictionForce).toFixed(2)} / ${params.mass}`,
        result: `Acceleration = ${acceleration.toFixed(2)} m/s²`,
      },
    ],
  };
}
