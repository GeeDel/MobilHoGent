// types.ts

export interface Voedselgroep {
  id: number;
  voedselgroepNaam: string;
  isVerwijderd: number;
}

export interface VoedselItem {
  id: number;
  voedselItemNaam: string;
  voedselItemPath: string;
  eenheid: string;
  fotoBestandsnaam: string;
  voedselgroep: Voedselgroep;
  voedselVoorraad?: any | null;
  gerechtIngredienten?: GerechtIngredient[] | null; 
}

export interface GerechtIngredient {
  id: number;
  hoeveelheid: number;
  eenheid: string;
  voedselItem: VoedselItem;
}

export interface Dish {
  id: number;
  gerechtNaam: string;
  gerechtPath: string;
  fotoBestandsnaam: string;
  isVerwijderd: number;
  gerechtIngredienten: GerechtIngredient[];
}
