import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { SamplePresets } from './SamplePresets';
import { Sparkles, AlertCircle } from 'lucide-react';

interface ProblemInputPanelProps {
  value: string;
  onChange: (value: string) => void;
  onParse: (text: string) => void;
  error: string | null;
}

export function ProblemInputPanel({ value, onChange, onParse, error }: ProblemInputPanelProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleParse = async () => {
    if (!value.trim()) return;
    
    setIsLoading(true);
    // Simulate async parsing
    setTimeout(() => {
      onParse(value);
      setIsLoading(false);
    }, 300);
  };

  const handlePresetSelect = (text: string) => {
    onChange(text);
    setTimeout(() => onParse(text), 100);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          Physics Problem Input
        </CardTitle>
        <CardDescription>
          Describe your physics problem in natural language
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Example: A ball is thrown at 30 m/s at an angle of 45 degrees. What is the maximum height?"
          className="min-h-[120px] resize-none"
        />
        
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        <Button 
          onClick={handleParse} 
          disabled={!value.trim() || isLoading}
          className="w-full"
          size="lg"
        >
          {isLoading ? 'Parsing...' : 'Parse & Visualize'}
        </Button>
        
        <SamplePresets onSelect={handlePresetSelect} />
      </CardContent>
    </Card>
  );
}
