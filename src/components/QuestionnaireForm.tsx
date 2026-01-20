import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { UserPreferences } from "@/types/car";
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react";

interface QuestionnaireFormProps {
  onSubmit: (preferences: UserPreferences) => void;
}

const questions = [
  {
    id: "budget",
    title: "What's your budget?",
    subtitle: "Select your comfortable price range",
    options: [
      { value: "under-400k", label: "Under R400,000", description: "Economy & Value" },
      { value: "400k-700k", label: "R400,000 - R700,000", description: "Mainstream" },
      { value: "700k-1m", label: "R700,000 - R1,000,000", description: "Premium" },
      { value: "1m-plus", label: "R1,000,000+", description: "Luxury" },
    ],
  },
  {
    id: "primaryUse",
    title: "Primary use of the vehicle?",
    subtitle: "What will you mainly use this car for?",
    options: [
      { value: "commute", label: "Daily Commute", description: "Work & errands" },
      { value: "family", label: "Family Transport", description: "Kids & cargo" },
      { value: "business", label: "Business / Professional", description: "Client impressions matter" },
      { value: "performance", label: "Performance / Enthusiast", description: "Driving enjoyment" },
    ],
  },
  {
    id: "drivingEnvironment",
    title: "Where do you mostly drive?",
    subtitle: "Your typical driving environment",
    options: [
      { value: "city", label: "City / Urban", description: "Stop-and-go traffic" },
      { value: "suburban", label: "Suburban", description: "Mixed roads" },
      { value: "highway", label: "Highway / Long Distance", description: "Cruising comfort" },
      { value: "mixed", label: "All of the Above", description: "Versatile needs" },
    ],
  },
  {
    id: "fuelPreference",
    title: "Fuel type preference?",
    subtitle: "What powers your ideal car?",
    options: [
      { value: "petrol", label: "Petrol / Gasoline", description: "Traditional & available" },
      { value: "hybrid", label: "Hybrid", description: "Best of both worlds" },
      { value: "electric", label: "Electric (EV)", description: "Zero emissions" },
      { value: "open", label: "No Preference", description: "Open to all options" },
    ],
  },
  {
    id: "ownershipMindset",
    title: "Ownership mindset?",
    subtitle: "How do you approach car ownership?",
    options: [
      { value: "long-term", label: "Long-term Ownership", description: "Keep 7+ years" },
      { value: "medium-term", label: "Medium-term", description: "3-5 years" },
      { value: "resale", label: "Resale Focused", description: "Trade frequently" },
      { value: "passion", label: "Passion Purchase", description: "Heart over logic" },
    ],
  },
];

const QuestionnaireForm = ({ onSubmit }: QuestionnaireFormProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const currentQuestion = questions[currentStep];
  const isLastStep = currentStep === questions.length - 1;
  const canProceed = answers[currentQuestion.id];

  const handleNext = () => {
    if (isLastStep) {
      const preferences: UserPreferences = {
        budget: answers.budget || "",
        primaryUse: answers.primaryUse || "",
        drivingEnvironment: answers.drivingEnvironment || "",
        monthlyMileage: "1000",
        familySize: "2",
        drivingStyle: "calm",
        fuelPreference: answers.fuelPreference || "",
        ownershipMindset: answers.ownershipMindset || "",
        location: "US",
      };
      onSubmit(preferences);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  return (
    <section className="py-12 md:py-20">
      <div className="container px-4 max-w-3xl mx-auto">
        {/* Progress indicator */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm text-muted-foreground">
              Question {currentStep + 1} of {questions.length}
            </span>
            <span className="text-sm text-primary font-medium">
              {Math.round(((currentStep + 1) / questions.length) * 100)}% Complete
            </span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
              style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="glass-card rounded-2xl p-8 md:p-10 animate-fade-in" key={currentStep}>
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-2">
            {currentQuestion.title}
          </h2>
          <p className="text-muted-foreground mb-8">{currentQuestion.subtitle}</p>

          <RadioGroup
            value={answers[currentQuestion.id] || ""}
            onValueChange={(value) =>
              setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }))
            }
            className="space-y-3"
          >
            {currentQuestion.options.map((option) => (
              <Label
                key={option.value}
                htmlFor={option.value}
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                  answers[currentQuestion.id] === option.value
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50 hover:bg-secondary/50"
                }`}
              >
                <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    answers[currentQuestion.id] === option.value
                      ? "border-primary bg-primary"
                      : "border-muted-foreground"
                  }`}
                >
                  {answers[currentQuestion.id] === option.value && (
                    <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{option.label}</p>
                  <p className="text-sm text-muted-foreground">{option.description}</p>
                </div>
              </Label>
            ))}
          </RadioGroup>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-10">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            <Button
              onClick={handleNext}
              disabled={!canProceed}
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6"
            >
              {isLastStep ? (
                <>
                  <Sparkles className="w-4 h-4" />
                  Get Recommendations
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuestionnaireForm;
