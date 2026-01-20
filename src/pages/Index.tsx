import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import QuestionnaireForm from "@/components/QuestionnaireForm";
import RecommendationsSection from "@/components/RecommendationsSection";
import Footer from "@/components/Footer";
import { UserPreferences, CarRecommendation } from "@/types/car";
import { getRecommendations } from "@/data/mockRecommendations";

const Index = () => {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [recommendations, setRecommendations] = useState<CarRecommendation[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSubmit = (prefs: UserPreferences) => {
    setPreferences(prefs);
    const recs = getRecommendations(prefs);
    setRecommendations(recs);
    setShowResults(true);
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setPreferences(null);
    setRecommendations([]);
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {!showResults ? (
        <>
          <HeroSection />
          <QuestionnaireForm onSubmit={handleSubmit} />
        </>
      ) : (
        <RecommendationsSection
          recommendations={recommendations}
          preferences={preferences!}
          onReset={handleReset}
        />
      )}
      <Footer />
    </div>
  );
};

export default Index;
