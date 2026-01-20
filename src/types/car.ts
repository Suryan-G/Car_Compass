export interface UserPreferences {
  budget: string;
  primaryUse: string;
  drivingEnvironment: string;
  monthlyMileage: string;
  familySize: string;
  drivingStyle: string;
  fuelPreference: string;
  ownershipMindset: string;
  location: string;
}

export interface OwnershipCost {
  insurance: number;
  fuel: number;
  maintenance: number;
  depreciation?: number;
}

export interface CarRecommendation {
  id: string;
  make: string;
  model: string;
  yearRange: string;
  bodyType: string;
  engine: string;
  drivetrain: string;
  priceRange: string;
  imageUrl?: string;
  whyItFits: string;
  pros: string[];
  cons: string[];
  ownershipCosts: OwnershipCost;
  bestFor: string;
  avoidIf: string;
  rating: number;
}
