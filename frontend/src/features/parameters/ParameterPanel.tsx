import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import type { ScenarioType, ScenarioParameters, ProjectileParameters, SuvatParameters, NewtonParameters } from '../../types/physics';
import { Sliders } from 'lucide-react';

interface ParameterPanelProps {
  scenario: ScenarioType;
  parameters: ScenarioParameters;
  onChange: (params: ScenarioParameters) => void;
}

export function ParameterPanel({ scenario, parameters, onChange }: ParameterPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sliders className="h-5 w-5" />
          Parameters
        </CardTitle>
        <CardDescription>Adjust values to see real-time changes</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {scenario === 'projectile' && (
          <ProjectileParameterControls
            parameters={parameters as ProjectileParameters}
            onChange={onChange}
          />
        )}
        {scenario === 'suvat' && (
          <SuvatParameterControls
            parameters={parameters as SuvatParameters}
            onChange={onChange}
          />
        )}
        {scenario === 'newton' && (
          <NewtonParameterControls
            parameters={parameters as NewtonParameters}
            onChange={onChange}
          />
        )}
      </CardContent>
    </Card>
  );
}

function ProjectileParameterControls({
  parameters,
  onChange,
}: {
  parameters: ProjectileParameters;
  onChange: (params: ScenarioParameters) => void;
}) {
  return (
    <>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Initial Velocity (m/s)</Label>
          <Input
            type="number"
            value={parameters.initialVelocity}
            onChange={(e) => onChange({ ...parameters, initialVelocity: parseFloat(e.target.value) || 0 })}
            className="w-20 h-8"
          />
        </div>
        <Slider
          value={[parameters.initialVelocity]}
          onValueChange={([value]) => onChange({ ...parameters, initialVelocity: value })}
          min={1}
          max={100}
          step={1}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Angle (degrees)</Label>
          <Input
            type="number"
            value={parameters.angle}
            onChange={(e) => onChange({ ...parameters, angle: parseFloat(e.target.value) || 0 })}
            className="w-20 h-8"
          />
        </div>
        <Slider
          value={[parameters.angle]}
          onValueChange={([value]) => onChange({ ...parameters, angle: value })}
          min={0}
          max={90}
          step={1}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Initial Height (m)</Label>
          <Input
            type="number"
            value={parameters.initialHeight}
            onChange={(e) => onChange({ ...parameters, initialHeight: parseFloat(e.target.value) || 0 })}
            className="w-20 h-8"
          />
        </div>
        <Slider
          value={[parameters.initialHeight]}
          onValueChange={([value]) => onChange({ ...parameters, initialHeight: value })}
          min={0}
          max={50}
          step={1}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Gravity (m/s²)</Label>
          <Input
            type="number"
            value={parameters.gravity}
            onChange={(e) => onChange({ ...parameters, gravity: parseFloat(e.target.value) || 9.8 })}
            className="w-20 h-8"
          />
        </div>
        <Slider
          value={[parameters.gravity]}
          onValueChange={([value]) => onChange({ ...parameters, gravity: value })}
          min={1}
          max={20}
          step={0.1}
        />
      </div>
    </>
  );
}

function SuvatParameterControls({
  parameters,
  onChange,
}: {
  parameters: SuvatParameters;
  onChange: (params: ScenarioParameters) => void;
}) {
  return (
    <>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Initial Velocity (m/s)</Label>
          <Input
            type="number"
            value={parameters.initialVelocity}
            onChange={(e) => onChange({ ...parameters, initialVelocity: parseFloat(e.target.value) || 0 })}
            className="w-20 h-8"
          />
        </div>
        <Slider
          value={[parameters.initialVelocity]}
          onValueChange={([value]) => onChange({ ...parameters, initialVelocity: value })}
          min={0}
          max={50}
          step={1}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Acceleration (m/s²)</Label>
          <Input
            type="number"
            value={parameters.acceleration}
            onChange={(e) => onChange({ ...parameters, acceleration: parseFloat(e.target.value) || 0 })}
            className="w-20 h-8"
          />
        </div>
        <Slider
          value={[parameters.acceleration]}
          onValueChange={([value]) => onChange({ ...parameters, acceleration: value })}
          min={-10}
          max={10}
          step={0.1}
        />
      </div>
    </>
  );
}

function NewtonParameterControls({
  parameters,
  onChange,
}: {
  parameters: NewtonParameters;
  onChange: (params: ScenarioParameters) => void;
}) {
  return (
    <>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Mass (kg)</Label>
          <Input
            type="number"
            value={parameters.mass}
            onChange={(e) => onChange({ ...parameters, mass: parseFloat(e.target.value) || 1 })}
            className="w-20 h-8"
          />
        </div>
        <Slider
          value={[parameters.mass]}
          onValueChange={([value]) => onChange({ ...parameters, mass: value })}
          min={1}
          max={100}
          step={1}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Force (N)</Label>
          <Input
            type="number"
            value={parameters.force}
            onChange={(e) => onChange({ ...parameters, force: parseFloat(e.target.value) || 0 })}
            className="w-20 h-8"
          />
        </div>
        <Slider
          value={[parameters.force]}
          onValueChange={([value]) => onChange({ ...parameters, force: value })}
          min={0}
          max={200}
          step={1}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Friction Coefficient</Label>
          <Input
            type="number"
            value={parameters.frictionCoefficient || 0}
            onChange={(e) => onChange({ ...parameters, frictionCoefficient: parseFloat(e.target.value) || undefined })}
            className="w-20 h-8"
          />
        </div>
        <Slider
          value={[parameters.frictionCoefficient || 0]}
          onValueChange={([value]) => onChange({ ...parameters, frictionCoefficient: value })}
          min={0}
          max={1}
          step={0.05}
        />
      </div>
    </>
  );
}
