import { useState } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProblemInputPanel } from './features/parser/ProblemInputPanel';
import { ParseResultsPanel } from './features/parser/ParseResultsPanel';
import { SimulationPanel } from './features/simulations/SimulationPanel';
import { ParameterPanel } from './features/parameters/ParameterPanel';
import { ChartsPanel } from './features/charts/ChartsPanel';
import { ExplanationPanel } from './features/explanations/ExplanationPanel';
import { WhatIfPanel } from './features/whatIf/WhatIfPanel';
import { useSessionState } from './hooks/useSessionState';
import { parsePhysicsProblemClient } from './lib/clientParser';
import type { ParsedPhysics, ScenarioParameters } from './types/physics';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

function App() {
  const [sessionState, setSessionState] = useSessionState();
  const [inputText, setInputText] = useState(sessionState.inputText || '');
  const [parseResult, setParseResult] = useState<ParsedPhysics | null>(sessionState.parseResult || null);
  const [parameters, setParameters] = useState<ScenarioParameters | null>(sessionState.parameters || null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);

  const handleParse = (text: string) => {
    try {
      const result = parsePhysicsProblemClient(text);
      setParseResult(result);
      setParameters(result.parameters);
      setParseError(null);
      setCurrentTime(0);
      setIsPlaying(false);
      
      // Save to session
      setSessionState({
        inputText: text,
        parseResult: result,
        parameters: result.parameters,
      });
    } catch (error) {
      setParseError(error instanceof Error ? error.message : 'Failed to parse problem');
      setParseResult(null);
      setParameters(null);
    }
  };

  const handleParameterChange = (newParams: ScenarioParameters) => {
    setParameters(newParams);
    setSessionState({
      ...sessionState,
      parameters: newParams,
    });
  };

  const handleTimeChange = (time: number) => {
    setCurrentTime(time);
  };

  const handlePlayPause = (playing: boolean) => {
    setIsPlaying(playing);
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="container mx-auto px-4 py-8 space-y-8">
          <HeroBanner />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <ProblemInputPanel
                value={inputText}
                onChange={setInputText}
                onParse={handleParse}
                error={parseError}
              />
              
              {parseResult && (
                <ParseResultsPanel result={parseResult} />
              )}
            </div>
            
            <div className="space-y-6">
              {parseResult && parameters && (
                <>
                  <SimulationPanel
                    scenario={parseResult.scenario}
                    parameters={parameters}
                    currentTime={currentTime}
                    isPlaying={isPlaying}
                    onTimeChange={handleTimeChange}
                    onPlayPause={handlePlayPause}
                  />
                  
                  <ParameterPanel
                    scenario={parseResult.scenario}
                    parameters={parameters}
                    onChange={handleParameterChange}
                  />
                </>
              )}
            </div>
          </div>
          
          {parseResult && parameters && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartsPanel
                scenario={parseResult.scenario}
                parameters={parameters}
                currentTime={currentTime}
              />
              
              <div className="space-y-6">
                <ExplanationPanel
                  scenario={parseResult.scenario}
                  parameters={parameters}
                />
                
                <WhatIfPanel
                  scenario={parseResult.scenario}
                  parameters={parameters}
                  onChange={handleParameterChange}
                />
              </div>
            </div>
          )}
        </main>
        
        <footer className="border-t mt-16 py-8">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} PhysiVision AI. Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
        
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
