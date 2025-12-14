import React from 'react';
import { useRoute } from "@react-navigation/native";
import { StyleSheet, Text, View,Image,  ActivityIndicator, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import { useStockWithDetails,useIngredientWithDetails, useDishWithDetails, useDishesQuery } from '../api/data';
import { useProductsQuery ,  useStockQuery} from '../api/data';
// tijdelijk
import { collection, addDoc } from "firebase/firestore";
import { db } from "../config/firebase";

// tijdelijk
import { Dish, Product, StockItem, StockDetail, DishWithDetails, IngredientDetail } from "../api/dataTypes";

  //




const StockAddScreen = () => {
// tijdelijk
// tijdelijk
  const { data: dishes, isLoading: dishesLoading } = useDishesQuery();
  const { data: stock, isLoading: stockLoading } = useStockQuery();


    // Gebruik useRoute om de parameters te lezen
  const route = useRoute<DishesStackNavProps<"productAdd">["route"]>();
  const { productId } = route.params || {};
  const { stock: StockDetail, isLoading } = useStockWithDetails();
  const { data: products, isLoading: productsLoading } = useProductsQuery();

  if (isLoading || productsLoading ) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Ingrediënten laden...</Text>

      </View>
    );
  }
  const productDetail  = StockDetail?.find(item => item.id === productId);
  const productIngredient = products?.find(p => p.id === productId);


  return (
    <View>

      <Text style={styles.title}>Bestel {productIngredient?.name}</Text>
      <Image source={{ uri: productIngredient?.image }} style={styles.itemImg} />
      <Text style={styles.description}>Huidige hoeveelheid in voorraad: {productDetail?.quantity} {productDetail?.unit}</Text> 
      <Text style={styles.description}>Minimale voorraad: {productDetail?.minStock} {productDetail?.unit}</Text>
      <StatusBar style="auto" />


    </View>
  )

}

export default StockAddScreen

const styles = StyleSheet.create({
  itemImg: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },
  title: {
    fontFamily: "AppFont",
    fontSize: 25,
    color: "#ffa500",
    marginBottom: 10,
  },
  description: {
    fontFamily: "AppFont",
    fontSize: 14,
    lineHeight: 20,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },

});
