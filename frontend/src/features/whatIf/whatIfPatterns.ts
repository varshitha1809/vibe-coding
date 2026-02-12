import type { ScenarioType, ScenarioParameters, ProjectileParameters, SuvatParameters, NewtonParameters } from '../../types/physics';

export function applyWhatIfPattern(
  scenario: ScenarioType,
  parameters: ScenarioParameters,
  input: string
): ScenarioParameters {
  const lowerInput = input.toLowerCase();

  // Extract parameter name and value
  const setMatch = lowerInput.match(/set\s+(\w+)\s+to\s+([0-9.]+)/);
  const increaseMatch = lowerInput.match(/increase\s+(\w+)\s+(?:by\s+)?([0-9.]+)/);
  const decreaseMatch = lowerInput.match(/decrease\s+(\w+)\s+(?:by\s+)?([0-9.]+)/);
  const doubleMatch = lowerInput.match(/double\s+(?:the\s+)?(\w+)/);
  const halveMatch = lowerInput.match(/halve\s+(?:the\s+)?(\w+)/);

  if (setMatch) {
    const [, param, value] = setMatch;
    return applyParameterChange(scenario, parameters, param, parseFloat(value), 'set');
  }

  if (increaseMatch) {
    const [, param, value] = increaseMatch;
    return applyParameterChange(scenario, parameters, param, parseFloat(value), 'increase');
  }

  if (decreaseMatch) {
    const [, param, value] = decreaseMatch;
    return applyParameterChange(scenario, parameters, param, parseFloat(value), 'decrease');
  }

  if (doubleMatch) {
    const [, param] = doubleMatch;
    return applyParameterChange(scenario, parameters, param, 2, 'multiply');
  }

  if (halveMatch) {
    const [, param] = halveMatch;
    return applyParameterChange(scenario, parameters, param, 0.5, 'multiply');
  }

  throw new Error('Could not understand what-if pattern. Try: "set X to Y", "increase X by Y", "double X"');
}

function applyParameterChange(
  scenario: ScenarioType,
  parameters: ScenarioParameters,
  paramName: string,
  value: number,
  operation: 'set' | 'increase' | 'decrease' | 'multiply'
): ScenarioParameters {
  const newParams = { ...parameters };

  // Normalize parameter names
  const paramMap: Record<string, string> = {
    velocity: 'initialVelocity',
    speed: 'initialVelocity',
    angle: 'angle',
    height: 'initialHeight',
    gravity: 'gravity',
    mass: 'mass',
    force: 'force',
    friction: 'frictionCoefficient',
    acceleration: 'acceleration',
  };

  const normalizedParam = paramMap[paramName] || paramName;

  if (!(normalizedParam in newParams)) {
    throw new Error(`Parameter "${paramName}" not found in current scenario`);
  }

  const currentValue = (newParams as any)[normalizedParam];

  switch (operation) {
    case 'set':
      (newParams as any)[normalizedParam] = value;
      break;
    case 'increase':
      (newParams as any)[normalizedParam] = currentValue + value;
      break;
    case 'decrease':
      (newParams as any)[normalizedParam] = currentValue - value;
      break;
    case 'multiply':
      (newParams as any)[normalizedParam] = currentValue * value;
      break;
  }

  return newParams;
}
