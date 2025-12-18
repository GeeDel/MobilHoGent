import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { StackScreenProps } from "@react-navigation/stack";
import { Dish, StockItem} from "../api/dataTypes";

export type DishesStackParamsList = {
  dishesTab: undefined,
  dishesList: undefined,
  dishDetail: {id : string, isEdit?: boolean},
  dishAdd: undefined,
  ingredientAdd: {dish: Dish},
  stockAdd: { productId?: number; product?: StockItem  },
  tempOrders: undefined,
  register: undefined,
  logout: undefined,
  productsList: undefined,
  productAdd:  { productId?: number},
  camera: { cameType?: string, collectionString:string, docId?:string,from: "productAdd" | "dishAdd" | "profile" | "register"};
};

export type AuthStackParamsList = {
  login: undefined;
};


export type DishesTabParamsList = {
  gerechten: undefined;
  voorraad: undefined;
  tempOrders: undefined;
  settingsDrawer: undefined;
};

export type DishesDrawerParamsList = {
  about: undefined;
  settings: undefined;
  productsList: undefined;
  profile: undefined;
 // productAdd:  { productId?: number},
 // camera: undefined;
  logout: undefined;
};


export type AuthStackNavProps<T extends keyof AuthStackParamsList> =
  StackScreenProps<AuthStackParamsList, T>;

export type DishesStackNavProps<T extends keyof DishesStackParamsList> =
  StackScreenProps<DishesStackParamsList, T>;

export type DishesTabNavProps<T extends keyof DishesTabParamsList> =
  BottomTabScreenProps<DishesTabParamsList, T>;

export type DishessDrawerNavProps<T extends keyof DishesDrawerParamsList> =
  DrawerScreenProps<DishesDrawerParamsList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList
      extends 
        AuthStackParamsList,
        DishesStackParamsList,
        DishesTabParamsList,
        DishesDrawerParamsList {}
  }
}