export type ScenarioType = 'projectile' | 'suvat' | 'newton';

export interface ProjectileParameters {
  initialVelocity: number; // m/s
  angle: number; // degrees
  initialHeight: number; // m
  gravity: number; // m/s²
}

export interface SuvatParameters {
  initialVelocity: number; // m/s
  finalVelocity?: number; // m/s
  acceleration: number; // m/s²
  time?: number; // s
  displacement?: number; // m
}

export interface NewtonParameters {
  mass: number; // kg
  force: number; // N
  frictionCoefficient?: number;
  initialVelocity?: number; // m/s
}

export type ScenarioParameters = ProjectileParameters | SuvatParameters | NewtonParameters;

export interface ParsedPhysics {
  scenario: ScenarioType;
  parameters: ScenarioParameters;
  rawText: string;
}

export interface TimeSeriesData {
  time: number[];
  position: number[];
  velocity: number[];
  acceleration: number[];
}
