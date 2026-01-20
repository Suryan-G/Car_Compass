import { CarRecommendation, UserPreferences } from "@/types/car";
import CarCard from "./CarCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trophy, Info } from "lucide-react";

interface RecommendationsSectionProps {
  recommendations: CarRecommendation[];
  preferences: UserPreferences;
  onReset: () => void;
}

const RecommendationsSection = ({
  recommendations,
  preferences,
  onReset,
}: RecommendationsSectionProps) => {
  const topPick = recommendations[0];

  const budgetLabel = {
    "under-400k": "Under R400,000",
    "400k-700k": "R400,000 - R700,000",
    "700k-1m": "R700,000 - R1,000,000",
    "1m-plus": "R1,000,000+",
  }[preferences.budget] || preferences.budget;

  const useLabel = {
    commute: "Daily Commute",
    family: "Family Transport",
    business: "Business / Professional",
    performance: "Performance / Enthusiast",
  }[preferences.primaryUse] || preferences.primaryUse;

  return (
    <section className="py-12 md:py-20">
      <div className="container px-4 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-4">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Your Personalized Results</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Top <span className="text-gradient">{recommendations.length} Recommendations</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Based on your {budgetLabel} budget, {useLabel.toLowerCase()} needs, and ownership preferences.
          </p>
        </div>

        {/* Summary box */}
        <div className="glass-card rounded-2xl p-6 mb-10 animate-fade-in">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-display font-semibold mb-1">Our Top Pick: {topPick.make} {topPick.model}</h3>
              <p className="text-sm text-muted-foreground">
                With a score of {topPick.rating}/100, the {topPick.model} offers the best balance of 
                reliability, ownership costs, and alignment with your stated needs. However, all options 
                below are strong choices — review the trade-offs to find your best fit.
              </p>
            </div>
          </div>
        </div>

        {/* Recommendations grid */}
        <div className="space-y-8">
          {recommendations.map((car, index) => (
            <CarCard key={car.id} car={car} rank={index + 1} />
          ))}
        </div>

        {/* Actions */}
        <div className="mt-12 text-center">
          <Button variant="outline" onClick={onReset} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Start Over with New Preferences
          </Button>
        </div>
      </div>
    </section>
  );
};

export default RecommendationsSection;
