import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, RotateCcw } from 'lucide-react';
import type { ScenarioType, ScenarioParameters } from '../../types/physics';
import { getMaxTime } from '../../simulations/shared/timeCalculations';

interface SimulationControlsProps {
  scenario: ScenarioType;
  parameters: ScenarioParameters;
  currentTime: number;
  isPlaying: boolean;
  onTimeChange: (time: number) => void;
  onPlayPause: (playing: boolean) => void;
}

export function SimulationControls({
  scenario,
  parameters,
  currentTime,
  isPlaying,
  onTimeChange,
  onPlayPause,
}: SimulationControlsProps) {
  const maxTime = getMaxTime(scenario, parameters);

  const handleReset = () => {
    onTimeChange(0);
    onPlayPause(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant={isPlaying ? 'default' : 'outline'}
          onClick={() => onPlayPause(!isPlaying)}
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        <Button size="sm" variant="outline" onClick={handleReset}>
          <RotateCcw className="h-4 w-4" />
        </Button>
        <span className="text-sm font-mono ml-auto">
          t = {currentTime.toFixed(2)}s / {maxTime.toFixed(2)}s
        </span>
      </div>
      
      <Slider
        value={[currentTime]}
        onValueChange={([value]) => onTimeChange(value)}
        max={maxTime}
        step={0.01}
        className="w-full"
      />
    </div>
  );
}
