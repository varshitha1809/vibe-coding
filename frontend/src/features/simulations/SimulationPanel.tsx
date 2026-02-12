import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProjectileCanvas } from '../../simulations/projectile/ProjectileCanvas';
import { SuvatCanvas } from '../../simulations/suvat/SuvatCanvas';
import { NewtonCanvas } from '../../simulations/newton/NewtonCanvas';
import { SimulationControls } from './SimulationControls';
import type { ScenarioType, ScenarioParameters } from '../../types/physics';
import { Play } from 'lucide-react';

interface SimulationPanelProps {
  scenario: ScenarioType;
  parameters: ScenarioParameters;
  currentTime: number;
  isPlaying: boolean;
  onTimeChange: (time: number) => void;
  onPlayPause: (playing: boolean) => void;
}

export function SimulationPanel({
  scenario,
  parameters,
  currentTime,
  isPlaying,
  onTimeChange,
  onPlayPause,
}: SimulationPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Play className="h-5 w-5" />
          Interactive Simulation
        </CardTitle>
        <CardDescription>Watch the physics in action</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted rounded-lg overflow-hidden">
          {scenario === 'projectile' && (
            <ProjectileCanvas
              parameters={parameters as any}
              currentTime={currentTime}
              isPlaying={isPlaying}
            />
          )}
          {scenario === 'suvat' && (
            <SuvatCanvas
              parameters={parameters as any}
              currentTime={currentTime}
              isPlaying={isPlaying}
            />
          )}
          {scenario === 'newton' && (
            <NewtonCanvas
              parameters={parameters as any}
              currentTime={currentTime}
              isPlaying={isPlaying}
            />
          )}
        </div>
        
        <SimulationControls
          scenario={scenario}
          parameters={parameters}
          currentTime={currentTime}
          isPlaying={isPlaying}
          onTimeChange={onTimeChange}
          onPlayPause={onPlayPause}
        />
      </CardContent>
    </Card>
  );
}
