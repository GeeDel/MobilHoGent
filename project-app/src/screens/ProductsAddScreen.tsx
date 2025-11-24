import React from 'react';
import { useRoute } from "@react-navigation/native";
import { StyleSheet, Text, View,Image,  ActivityIndicator } from 'react-native';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import { useStockWithDetails,useIngredientWithDetails } from '../api/data';
import { useIngredientsQuery } from '../api/data';

const ProductsAddScreen = () => {
    // Gebruik useRoute om de parameters te lezen
  const route = useRoute<DishesStackNavProps<"productAdd">["route"]>();
  const { productId } = route.params || {};
  const { stock: StockDetail, isLoading } = useStockWithDetails();
  const { data: ingredients, isLoading: ingredientsLoading } = useIngredientsQuery();

  if (isLoading || ingredientsLoading ) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Ingrediënten laden...</Text>
      </View>
    );
  }
  console.log("ProductsAddScreen - ingredients:", ingredients);
  // const productDetail  = StockDetail?.find(item => item.id === productId);
  // console.log("ProductsAddScreen - productId:", productId);
  // const productIngredient = productDetail ? StockDetail?.find(ing => ing.id === productId) : null;
  // console.log("ProductsAddScreen - productDetail:", productDetail);
  return (
    <View>
      <Text>We gaan nieuwe producten bestellen</Text>
      <Text style={styles.title}>{}</Text>
      {/* <Image source={ uri: "" style={styles.itemImg} />
      <Text style={styles.description}>Huidige hoeveelheid in voorraad: {productDetail?.quantity} {productDetail?.unit}</Text> 
      <Text style={styles.description}>Minimale voorraad: {productDetail?.minStock} {productDetail?.unit}</Text> */}
    </View>
  )
}

export default ProductsAddScreen

const styles = StyleSheet.create({
  itemImg: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },
  title: {
    fontSize: 25,
    color: "#ffa500",
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },

})