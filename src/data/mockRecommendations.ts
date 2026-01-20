import { CarRecommendation, UserPreferences } from "@/types/car";

export const getRecommendations = (preferences: UserPreferences): CarRecommendation[] => {
  // Mock recommendations based on user preferences
  const recommendations: CarRecommendation[] = [
    {
      id: "1",
      make: "Toyota",
      model: "Corolla Cross Hybrid",
      yearRange: "2022-2024",
      bodyType: "Compact SUV",
      engine: "1.8L 4-cylinder + Electric Motor",
      drivetrain: "FWD",
      priceRange: "R480,000 - R580,000",
      whyItFits: "The Corolla Cross Hybrid offers exceptional reliability and fuel efficiency, making it ideal for daily commuting in South Africa. Toyota's hybrid system is proven over decades, and resale values remain strong.",
      pros: [
        "Industry-leading reliability",
        "Excellent fuel economy (4.5L/100km combined)",
        "Strong resale value in SA market",
        "Smooth, refined ride quality",
        "Comprehensive safety features standard"
      ],
      cons: [
        "Not the most exciting to drive",
        "Interior design is conservative",
        "Limited cargo space vs. larger SUVs",
        "Rear seat headroom tight for tall passengers"
      ],
      ownershipCosts: {
        insurance: 1850,
        fuel: 1400,
        maintenance: 950,
        depreciation: 4200
      },
      bestFor: "Commuters who prioritize reliability, fuel savings, and want a stress-free ownership experience.",
      avoidIf: "You need AWD capability, want an engaging driving experience, or require significant cargo space.",
      rating: 92
    },
    {
      id: "2",
      make: "Mazda",
      model: "CX-5",
      yearRange: "2022-2024",
      bodyType: "Compact SUV",
      engine: "2.5L Turbo 4-cylinder",
      drivetrain: "AWD",
      priceRange: "R650,000 - R850,000",
      whyItFits: "The CX-5 delivers the practicality of an SUV with driving dynamics that rival luxury brands. Premium interior quality exceeds its price point.",
      pros: [
        "Engaging, sporty driving dynamics",
        "Upscale interior materials and design",
        "Strong safety ratings",
        "Reliable powertrain with solid resale",
        "AWD available for versatility"
      ],
      cons: [
        "Smaller cargo area than competitors",
        "Turbo engine prefers premium fuel",
        "Infotainment system takes getting used to",
        "No hybrid option available in SA"
      ],
      ownershipCosts: {
        insurance: 2100,
        fuel: 2400,
        maintenance: 1200,
        depreciation: 5500
      },
      bestFor: "Drivers who want SUV practicality without sacrificing driving enjoyment. Great for couples or small families.",
      avoidIf: "You need maximum cargo space, prefer a hybrid, or want the lowest running costs.",
      rating: 88
    },
    {
      id: "3",
      make: "Volkswagen",
      model: "Polo",
      yearRange: "2023-2024",
      bodyType: "Hatchback",
      engine: "1.0L TSI Turbo",
      drivetrain: "FWD",
      priceRange: "R380,000 - R480,000",
      whyItFits: "The Polo combines German build quality with excellent fuel efficiency and a refined driving experience. Popular in South Africa with good parts availability.",
      pros: [
        "Excellent build quality",
        "Refined, comfortable ride",
        "Strong dealer network in SA",
        "Good fuel economy (5.5L/100km)",
        "Modern infotainment and safety tech"
      ],
      cons: [
        "Service costs higher than Japanese rivals",
        "DSG gearbox can be expensive to repair",
        "Limited rear legroom",
        "Base engine needs revs for overtaking"
      ],
      ownershipCosts: {
        insurance: 1650,
        fuel: 1600,
        maintenance: 1100,
        depreciation: 4800
      },
      bestFor: "Urban drivers who value quality, efficiency, and European refinement in a compact package.",
      avoidIf: "You need more space, want lowest possible running costs, or frequently carry rear passengers.",
      rating: 86
    },
    {
      id: "4",
      make: "Haval",
      model: "Jolion",
      yearRange: "2022-2024",
      bodyType: "Compact SUV",
      engine: "1.5L Turbo 4-cylinder",
      drivetrain: "FWD",
      priceRange: "R380,000 - R450,000",
      whyItFits: "The Jolion offers exceptional value with generous standard features and a comprehensive warranty. Great for budget-conscious buyers wanting SUV practicality.",
      pros: [
        "Excellent value for money",
        "Generous standard features",
        "5-year/100,000km warranty",
        "Spacious interior",
        "Modern design and technology"
      ],
      cons: [
        "Relatively new brand (less track record)",
        "Resale value uncertain long-term",
        "Parts availability outside main centers",
        "Ride quality can be firm"
      ],
      ownershipCosts: {
        insurance: 1450,
        fuel: 1800,
        maintenance: 850,
        depreciation: 5800
      },
      bestFor: "Value-conscious buyers who want modern features and space without stretching the budget.",
      avoidIf: "You prioritize proven long-term reliability or plan to resell within 3 years.",
      rating: 82
    }
  ];

  return recommendations;
};
