export interface SoilProfile {
  pHDefault: number;
  omDefault: number; // Organic Matter %
  texture: string;
  constraints: string[];
  salinityRisk: boolean;
  haorRisk: boolean;
  droughtRisk: boolean;
  charRisk: boolean;
  aezCode: number;
  aezName: string;
}

export interface DistrictInfo {
  name: string;
  division: string;
  upazilas: string[];
  defaultAEZ: number;
  soil: SoilProfile;
}

export interface CropVariant {
  id: string;
  name: string;
  bengaliName: string;
  varietyCode: string;
  season: 'Boro' | 'Aman' | 'Aus' | 'Rabi' | 'Kharif-1' | 'Kharif-2';
  durationDays: number;
  avgYield: number; // t/ha
  maxYield?: number; // t/ha
  tolerance: string;
  bengaliTolerance: string;
  specialNotes: string;
  bengaliSpecialNotes: string;
}

export interface NonRiceCashCrop {
  id: string;
  name: string;
  bengaliName: string;
  varietyCode: string;
  durationDays: string;
  avgYield: string;
  environmentalTarget: string;
  bengaliEnvironmentalTarget: string;
  inputCostClass: 'Tier 1' | 'Tier 2' | 'Tier 3' | 'Tier 4';
  costPerDecimal: number;
}

export interface FertilizerDose {
  urea: number; // kg per decimal
  tsp: number; // kg per decimal
  mop: number; // kg per decimal
  gypsum: number; // kg per decimal
  znso4?: number; // kg per decimal
  boricAcid?: number; // kg per decimal
  cowdung?: number; // kg per decimal
  applicationSplits: string[];
  bengaliSplits: string[];
}

export interface ThreatProfile {
  name: string;
  bengaliName: string;
  economicThreshold: string;
  bengaliThreshold: string;
  tradeNames: string; // e.g. "Nativo 75WG, Amistar Top"
  dosage: string; // e.g. "0.6g / 1L water"
  bengaliDosage: string;
  damageType: string;
  bengaliDamageType: string;
  remediation: string;
  bengaliRemediation: string;
}

export interface RecommendationResult {
  crop: string;
  bengaliCrop: string;
  varietyCode: string;
  suitabilityScore: number;
  reasons: string[];
  bengaliReasons: string[];
  sowingWindow: string;
  bengaliSowingWindow: string;
  durationLabel: string;
  bengaliDurationLabel: string;
  fertilizerSchedule: FertilizerDose;
  threats: ThreatProfile[];
  warnings: string[];
  bengaliWarnings: string[];
  marketAdvice: string;
  bengaliMarketAdvice: string;
  specialNotes: string;
  bengaliSpecialNotes: string;
  yieldEstimate: number; // kg per decimal
  grossIncomeEstimate: number; // BDT per decimal
  inputCostEstimate: number; // BDT per decimal
}
