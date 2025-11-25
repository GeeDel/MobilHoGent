import React from "react";
import { View, Text } from "react-native";
import { Dish } from "../api/dataTypes";
import { useDishWithDetails } from "../api/data";
import Entypo from '@expo/vector-icons/Entypo';

// Definieer de interface voor je props
interface IngredientQuantityComparisonProps {
  item: Dish; // Het item is van het type 'Dish'
}

const minQuantityDishes = 10; // Minimum hoeveelheid gerechten die kunnen gemaakt worden

export const IngredientQuantityComparison: React.FC<IngredientQuantityComparisonProps> = ({ item }) => {
  const { dish: dishWithDetails, isLoading } = useDishWithDetails(item.id);

  if (isLoading) {
    return (
      <View style={{ padding: 12 }}>
        <Text>Loading...</Text>
      </View>
    );
  };

  const enoughIngredients = dishWithDetails?.ingredientDetails?.every(ing => {
    const totalStock = ing.stock
      ? ing.stock.reduce((sum, s) => sum + s.quantity, 0)
      : 0;
    return totalStock >= (ing.requiredQuantity * minQuantityDishes);
  });

  return (
    <View >
      {enoughIngredients && (
        <View style={{ flexDirection: 'row', justifyContent:"flex-start",  alignItems: 'center' }}>
        <Entypo name="cross" size={24} color="red" />
          <Text style={{ marginLeft: 8, color:"red", fontSize:12 }}>
            Voor één ingrediënt onvoldoende voor {minQuantityDishes} gerechten.
          </Text>
          </View>
        )}
    </View>   
  );
}

export default IngredientQuantityComparison;
