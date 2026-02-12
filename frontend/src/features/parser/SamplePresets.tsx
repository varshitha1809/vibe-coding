import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { sampleProblems } from '../../content/sampleProblems';

interface SamplePresetsProps {
  onSelect: (text: string) => void;
}

export function SamplePresets({ onSelect }: SamplePresetsProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">Try a sample problem:</p>
      <div className="space-y-2">
        {sampleProblems.map((sample, index) => (
          <div key={index} className="flex items-start gap-2">
            <Badge variant="outline" className="mt-1 shrink-0">
              {sample.type}
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto py-2 px-3 text-left justify-start whitespace-normal"
              onClick={() => onSelect(sample.text)}
            >
              {sample.label}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
