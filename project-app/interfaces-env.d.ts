interface GerechtIngredient {
  id: number;
  hoeveelheid: number;
  eenheid: string;
  voedselItem: VoedselItem;
}

interface VoedselItem {
  id: number;
  voedselItemNaam: string;
  voedselItemPath: string;
  eenheid: string;
  fotoBestandsnaam: string;
  voedselgroep: Voedselgroep;
  voedselVoorraad?: any;
  gerechtIngredienten?: any;
}

interface Voedselgroep {
  id: number;
  voedselgroepNaam: string;
  isVerwijderd: number;
}

interface Dish {
  id: number;
  gerechtNaam: string;
  gerechtPath: string;
  fotoBestandsnaam: string;
  isVerwijderd: number;
  gerechtIngredienten: GerechtIngredient[];
}

interface Stock {
    id: number;


};

interface AppUser {
    id: number;
};