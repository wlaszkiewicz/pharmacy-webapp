export interface Drug {
  id: number;
  brandName: string;
  manufacturer?: string;
  description: string;
  category: string;
  price: number;
  imagePath?: string;
  isAvailable: boolean;
  premium?: boolean;
  natural?: boolean;
  origin?: string;
  strength?: string;
  dosageForm?: string;
  quantity?: string;
  prescriptionStatus?: "OTC" | " Rx-only";
  availableCopies: number;
  activeIngredient?: string;
}
