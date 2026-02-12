import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { generateExplanation } from './explanationBuilders';
import type { ScenarioType, ScenarioParameters } from '../../types/physics';
import { BookOpen } from 'lucide-react';

interface ExplanationPanelProps {
  scenario: ScenarioType;
  parameters: ScenarioParameters;
}

export function ExplanationPanel({ scenario, parameters }: ExplanationPanelProps) {
  const explanation = generateExplanation(scenario, parameters);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Step-by-Step Explanation
        </CardTitle>
        <CardDescription>Understanding the physics</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {explanation.steps.map((step, index) => (
            <AccordionItem key={index} value={`step-${index}`}>
              <AccordionTrigger className="text-left">
                <span className="font-semibold">Step {index + 1}: {step.title}</span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 text-sm">
                  <p>{step.description}</p>
                  {step.equation && (
                    <div className="bg-muted p-3 rounded font-mono text-xs">
                      {step.equation}
                    </div>
                  )}
                  {step.substitution && (
                    <div className="bg-muted p-3 rounded font-mono text-xs">
                      {step.substitution}
                    </div>
                  )}
                  {step.result && (
                    <p className="font-semibold text-primary">
                      Result: {step.result}
                    </p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
