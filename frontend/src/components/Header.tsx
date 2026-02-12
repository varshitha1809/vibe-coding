import { Beaker } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <img 
            src="/assets/generated/physivision-logo.dim_512x512.png" 
            alt="PhysiVision AI" 
            className="h-10 w-10"
          />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">PhysiVision AI</h1>
            <p className="text-sm text-muted-foreground">AI-Powered Physics Visualization</p>
          </div>
        </div>
      </div>
    </header>
  );
}
