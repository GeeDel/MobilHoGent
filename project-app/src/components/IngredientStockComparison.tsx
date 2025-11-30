import React from "react";
import { View, Text } from "react-native";
import { Dish } from "../api/dataTypes";
import { useDishWithDetails } from "../api/data";
import { useAppSelector } from "../hooks/reduxHooks";
import Entypo from '@expo/vector-icons/Entypo';

// Definieer de interface voor je props
interface IngredientStockComparisonProps {
  item: Dish; // Het item is van het type 'Dish'
}

export const IngredientStockComparison: React.FC<IngredientStockComparisonProps> = ({ item }) => {
  const { dish: dishWithDetails, isLoading } = useDishWithDetails(item.id);
  // tijdeljk
  const minQuantityDishes = useAppSelector<number>((storeState) => storeState.minQuote.value);

  if (isLoading) {
    return (
      <View style={{ padding: 12 }}>
        <Text>Loading...</Text>
      </View>
    );
  }
  const enoughIngredients = dishWithDetails?.ingredientDetails?.every(ing => {
  console.log("ingredient", ing.name);
    const totalStock = ing.stock
      ? ing.stock.reduce((sum, s) => sum + s.quantity, 0)
      : 0;

    return totalStock >= (ing.requiredQuantity * minQuantityDishes);
  });
  return (
    <View>
      {!enoughIngredients && (
        <View style={{ flexDirection: 'row', justifyContent:"flex-start", alignItems: 'center' }}>
          <Entypo name="cross" size={24} color="red" />
          <Text style={{ marginLeft: 8, color:"red", fontSize:12 }}>
            Voor één ingrediënt onvoldoende voor {minQuantityDishes} gerechten.
          </Text>
        </View>
      )}
    </View>
  );
};

export default IngredientStockComparison;
