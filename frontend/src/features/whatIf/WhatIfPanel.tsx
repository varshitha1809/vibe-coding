import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { applyWhatIfPattern } from './whatIfPatterns';
import type { ScenarioType, ScenarioParameters } from '../../types/physics';
import { Lightbulb, Info } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface WhatIfPanelProps {
  scenario: ScenarioType;
  parameters: ScenarioParameters;
  onChange: (params: ScenarioParameters) => void;
}

export function WhatIfPanel({ scenario, parameters, onChange }: WhatIfPanelProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleApply = () => {
    try {
      const newParams = applyWhatIfPattern(scenario, parameters, input);
      onChange(newParams);
      setSuccess('Parameters updated successfully!');
      setError(null);
      setInput('');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to apply what-if scenario');
      setSuccess(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5" />
          What-If Scenarios
        </CardTitle>
        <CardDescription>Quickly modify parameters with natural language</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., increase angle to 60 degrees"
            onKeyDown={(e) => e.key === 'Enter' && handleApply()}
          />
          <Button onClick={handleApply} disabled={!input.trim()}>
            Apply
          </Button>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert>
            <AlertDescription className="text-green-600">{success}</AlertDescription>
          </Alert>
        )}

        <Collapsible>
          <CollapsibleTrigger className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <Info className="h-4 w-4" />
            View supported patterns
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2">
            <div className="text-xs space-y-1 bg-muted p-3 rounded">
              <p className="font-semibold mb-2">Examples:</p>
              <p>• "set angle to 60"</p>
              <p>• "increase velocity by 10"</p>
              <p>• "double the mass"</p>
              <p>• "set friction to 0.5"</p>
              <p>• "decrease acceleration by 2"</p>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}
