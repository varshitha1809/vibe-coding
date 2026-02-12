import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ParsedPhysics } from '../../types/physics';
import { CheckCircle2 } from 'lucide-react';

interface ParseResultsPanelProps {
  result: ParsedPhysics;
}

export function ParseResultsPanel({ result }: ParseResultsPanelProps) {
  const scenarioLabels = {
    projectile: 'Projectile Motion',
    suvat: 'SUVAT Kinematics',
    newton: "Newton's Laws",
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          Parsed Successfully
        </CardTitle>
        <CardDescription>Detected scenario and extracted parameters</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium mb-2">Scenario Type:</p>
          <Badge variant="default" className="text-base px-3 py-1">
            {scenarioLabels[result.scenario]}
          </Badge>
        </div>
        
        <div>
          <p className="text-sm font-medium mb-2">Extracted Parameters:</p>
          <pre className="bg-muted p-3 rounded-md text-xs overflow-auto">
            {JSON.stringify(result.parameters, null, 2)}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
}
