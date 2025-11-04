import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { StackScreenProps } from "@react-navigation/stack";

export type DishesStackParamsList = {
  Login: undefined;
  detail: undefined;
  test: undefined;
  dishesList: undefined,
};

export type DishesTabParamsList = {
  parkingsStack: undefined;
  map: undefined;
  settingsDrawer: undefined;
  moreDrawer: undefined;
};

export type DishesDrawerParamsList = {
  profile: undefined;
  about: undefined;
  settings: undefined;
};

export type DishesStackNavProps<T extends keyof DishesStackParamsList> =
  StackScreenProps<DishesStackParamsList, T>;

export type DishesTabNavProps<T extends keyof DishesTabParamsList> =
  BottomTabScreenProps<DishesTabParamsList, T>;

export type DishessDrawerNavProps<T extends keyof DishesDrawerParamsList> =
  DrawerScreenProps<DishesDrawerParamsList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList
      extends DishesStackParamsList,
        DishesTabParamsList,
        DishesDrawerParamsList {}
  }
}