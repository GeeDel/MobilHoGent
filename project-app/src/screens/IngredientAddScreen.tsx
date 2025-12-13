import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { useNavigation, useRoute } from "@react-navigation/native";
import { DishesStackNavProps } from "../navigation/navigationTypes";
import { useDishWithDetails } from "../api/data";

const IngredientAddScreen = () => {
    const { params: { dish },
    } = useRoute<DishesStackNavProps<"dishDetail">["route"]>();
    const navigation = useNavigation<DishesStackNavProps<"dishDetail">["navigation"]>();
    const { dish: dishWithDetails, isLoading } = useDishWithDetails(dish.id);
  return (
    <View>
      <Text>Ingedient toevoegen voor {dish.name} met al {dish.ingredients.length} ingediënten</Text>
      <StatusBar style="auto" />

    </View>
  )
}

export default IngredientAddScreen

const styles = StyleSheet.create({})