export interface DrugAdmin {
  id: number;
  ma: string;
  price: number;
  brandName: string;
  manufacturer: string;
  activeIngredient: string;
  drugForm: string;
  routeOfAdministration: string;
  prescriptionStatus: string;
  description: string;
  category: string;
  benefits: string[];
  ingredients: string[];
  origin: string;
  controlledSubstanceStatus: string;
  contraindications: string;
  sideEffects: string;
  dosage: string;
  expirationDate: string;
  storageConditions: string;
  availableCopies: number;
  imagePath: string;
  strength: string;
  quantity: string;
  natural: boolean;
  premium: boolean;
}
