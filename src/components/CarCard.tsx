import { CarRecommendation } from "@/types/car";
import { Badge } from "@/components/ui/badge";
import { Check, X, Car, Gauge, Fuel, Settings } from "lucide-react";

interface CarCardProps {
  car: CarRecommendation;
  rank: number;
}

const CarCard = ({ car, rank }: CarCardProps) => {
  const totalMonthlyCost =
    car.ownershipCosts.insurance +
    car.ownershipCosts.fuel +
    car.ownershipCosts.maintenance +
    (car.ownershipCosts.depreciation || 0);

  return (
    <div className="glass-card rounded-2xl overflow-hidden animate-slide-up" style={{ animationDelay: `${rank * 0.1}s` }}>
      {/* Header */}
      <div className="relative p-6 pb-4 border-b border-border">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-display font-bold text-sm">
                #{rank}
              </span>
              <Badge variant="secondary" className="text-xs">
                {car.rating}/100 Score
              </Badge>
            </div>
            <h3 className="font-display text-2xl font-bold">
              {car.make} {car.model}
            </h3>
            <p className="text-muted-foreground text-sm">{car.yearRange}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Price Range</p>
            <p className="font-display text-lg font-semibold text-primary">{car.priceRange}</p>
          </div>
        </div>

        {/* Quick specs */}
        <div className="flex flex-wrap gap-4 mt-4 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Car className="w-4 h-4" />
            <span>{car.bodyType}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Gauge className="w-4 h-4" />
            <span>{car.drivetrain}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Fuel className="w-4 h-4" />
            <span>{car.engine}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Why it fits */}
        <div>
          <h4 className="font-display font-semibold mb-2 flex items-center gap-2">
            <Settings className="w-4 h-4 text-primary" />
            Why It Fits Your Needs
          </h4>
          <p className="text-muted-foreground text-sm leading-relaxed">{car.whyItFits}</p>
        </div>

        {/* Pros & Cons */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-primary/5 rounded-xl p-4">
            <h5 className="font-medium text-sm mb-3 text-primary">Advantages</h5>
            <ul className="space-y-2">
              {car.pros.slice(0, 4).map((pro, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-destructive/5 rounded-xl p-4">
            <h5 className="font-medium text-sm mb-3 text-destructive">Trade-offs</h5>
            <ul className="space-y-2">
              {car.cons.slice(0, 4).map((con, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <X className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Ownership costs table */}
        <div>
          <h4 className="font-display font-semibold mb-3">Estimated Monthly Ownership Costs</h4>
          <div className="bg-secondary/50 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-border">
                  <td className="px-4 py-3 text-muted-foreground">Insurance</td>
                  <td className="px-4 py-3 text-right font-medium">R{car.ownershipCosts.insurance.toLocaleString()}/mo</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="px-4 py-3 text-muted-foreground">Fuel</td>
                  <td className="px-4 py-3 text-right font-medium">R{car.ownershipCosts.fuel.toLocaleString()}/mo</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="px-4 py-3 text-muted-foreground">Maintenance</td>
                  <td className="px-4 py-3 text-right font-medium">R{car.ownershipCosts.maintenance.toLocaleString()}/mo</td>
                </tr>
                {car.ownershipCosts.depreciation && (
                  <tr className="border-b border-border">
                    <td className="px-4 py-3 text-muted-foreground">Depreciation</td>
                    <td className="px-4 py-3 text-right font-medium">R{car.ownershipCosts.depreciation.toLocaleString()}/mo</td>
                  </tr>
                )}
                <tr className="bg-primary/10">
                  <td className="px-4 py-3 font-semibold">Total Monthly Cost</td>
                  <td className="px-4 py-3 text-right font-bold text-primary">R{totalMonthlyCost.toLocaleString()}/mo</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mt-2 italic">
            *Estimates based on South African averages. Actual costs may vary by location and driving habits.
          </p>
        </div>

        {/* Best for / Avoid if */}
        <div className="grid md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-secondary/30">
            <p className="text-xs uppercase tracking-wider text-primary mb-1 font-medium">Best For</p>
            <p className="text-sm">{car.bestFor}</p>
          </div>
          <div className="p-4 rounded-xl bg-secondary/30">
            <p className="text-xs uppercase tracking-wider text-accent mb-1 font-medium">Avoid If</p>
            <p className="text-sm">{car.avoidIf}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
