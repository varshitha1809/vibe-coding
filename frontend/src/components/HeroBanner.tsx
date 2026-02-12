export function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-lg border bg-card">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="/assets/generated/physivision-hero.dim_1600x600.png" 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative px-8 py-12 text-center">
        <h2 className="text-3xl font-bold mb-3">Transform Physics Problems into Interactive Simulations</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Enter a natural language physics problem and watch it come to life with real-time simulations, 
          interactive graphs, and step-by-step explanations.
        </p>
      </div>
    </div>
  );
}
