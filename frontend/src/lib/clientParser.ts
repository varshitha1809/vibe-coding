import type { ParsedPhysics, ProjectileParameters, SuvatParameters, NewtonParameters } from '../types/physics';

export function parsePhysicsProblemClient(text: string): ParsedPhysics {
  const lowerText = text.toLowerCase();
  
  // Projectile motion detection
  if (
    lowerText.includes('projectile') ||
    lowerText.includes('thrown') ||
    lowerText.includes('launched') ||
    lowerText.includes('trajectory') ||
    (lowerText.includes('angle') && (lowerText.includes('velocity') || lowerText.includes('speed')))
  ) {
    return {
      scenario: 'projectile',
      parameters: parseProjectile(text),
      rawText: text,
    };
  }
  
  // Newton's laws detection
  if (
    lowerText.includes('force') ||
    lowerText.includes('newton') ||
    lowerText.includes('friction') ||
    (lowerText.includes('mass') && lowerText.includes('acceleration'))
  ) {
    return {
      scenario: 'newton',
      parameters: parseNewton(text),
      rawText: text,
    };
  }
  
  // SUVAT kinematics detection
  if (
    lowerText.includes('acceleration') ||
    lowerText.includes('displacement') ||
    lowerText.includes('suvat') ||
    lowerText.includes('constant acceleration') ||
    (lowerText.includes('velocity') && lowerText.includes('time'))
  ) {
    return {
      scenario: 'suvat',
      parameters: parseSuvat(text),
      rawText: text,
    };
  }
  
  throw new Error('Could not identify physics scenario. Try mentioning projectile motion, forces, or constant acceleration.');
}

function parseProjectile(text: string): ProjectileParameters {
  const velocity = extractNumber(text, ['velocity', 'speed', 'm/s', 'ms']) || 20;
  const angle = extractNumber(text, ['angle', 'degrees', '°']) || 45;
  const height = extractNumber(text, ['height', 'above', 'from']) || 0;
  const gravity = extractNumber(text, ['gravity', 'g']) || 9.8;
  
  return {
    initialVelocity: velocity,
    angle: angle,
    initialHeight: height,
    gravity: gravity,
  };
}

function parseSuvat(text: string): SuvatParameters {
  const u = extractNumber(text, ['initial velocity', 'u', 'starts']) || 0;
  const v = extractNumber(text, ['final velocity', 'v', 'reaches']);
  const a = extractNumber(text, ['acceleration', 'a']) || 2;
  const t = extractNumber(text, ['time', 't', 'seconds']);
  const s = extractNumber(text, ['displacement', 'distance', 's', 'meters']);
  
  return {
    initialVelocity: u,
    finalVelocity: v,
    acceleration: a,
    time: t,
    displacement: s,
  };
}

function parseNewton(text: string): NewtonParameters {
  const mass = extractNumber(text, ['mass', 'kg', 'kilogram']) || 10;
  const force = extractNumber(text, ['force', 'n', 'newton', 'push', 'pull']) || 50;
  const friction = extractNumber(text, ['friction', 'coefficient', 'μ', 'mu']);
  const velocity = extractNumber(text, ['velocity', 'speed', 'initial']);
  
  return {
    mass: mass,
    force: force,
    frictionCoefficient: friction,
    initialVelocity: velocity,
  };
}

function extractNumber(text: string, keywords: string[]): number | undefined {
  const lowerText = text.toLowerCase();
  
  for (const keyword of keywords) {
    const pattern = new RegExp(`${keyword}[:\\s=]*([0-9]+\\.?[0-9]*)`, 'i');
    const match = lowerText.match(pattern);
    if (match && match[1]) {
      return parseFloat(match[1]);
    }
  }
  
  // Try to find standalone numbers near keywords
  for (const keyword of keywords) {
    const keywordIndex = lowerText.indexOf(keyword);
    if (keywordIndex !== -1) {
      const surrounding = lowerText.substring(
        Math.max(0, keywordIndex - 20),
        Math.min(lowerText.length, keywordIndex + keyword.length + 20)
      );
      const numberMatch = surrounding.match(/([0-9]+\.?[0-9]*)/);
      if (numberMatch) {
        return parseFloat(numberMatch[1]);
      }
    }
  }
  
  return undefined;
}
