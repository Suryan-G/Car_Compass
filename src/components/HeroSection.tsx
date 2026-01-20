import { Car, Gauge, Shield, DollarSign } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />
      
      {/* Subtle glow effect */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 blur-[100px] rounded-full" />
      
      <div className="relative z-10 container px-4 text-center">
        <div className="animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-6">
            <Car className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">AI-Powered Car Advisor</span>
          </div>
          
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            Find Your
            <span className="text-gradient"> Perfect Car</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Expert recommendations based on your lifestyle, budget, and real ownership costs. 
            No hype — just honest, data-driven guidance.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-primary" />
              <span>Unbiased Advice</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <DollarSign className="w-4 h-4 text-primary" />
              <span>True Cost Analysis</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Gauge className="w-4 h-4 text-primary" />
              <span>Expert Insights</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
