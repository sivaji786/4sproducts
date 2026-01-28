export interface NutritionalInfo {
  energy: number;
  protein: number;
  carbohydrate: number;
  fiber: number;
  sugar: number;
  addedSugar: number;
  fat: number;
  saturatedFat: number;
  cholesterol: number;
  iron: number;
  sodium: number;
}

export interface ProductImage {
  id: string;
  productId: string;
  imagePath: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string | File;
  gallery: ProductImage[];
  description: string;
  fullDescription: string;
  nutritionalInfo: NutritionalInfo;
  ingredients: string;
  directions: string[];
  usp: string[];
  reconstitutionRatio: string;
  allergenAdvice: string;
  price: number;
}
