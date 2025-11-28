import React from 'react';
import { StyleSheet, Text, View,Image,  ActivityIndicator } from 'react-native';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import { useStockWithDetails,useIngredientWithDetails } from '../api/data';
import { usePoductsQuery } from '../api/data';
import CameraComponent from '../components/CameraComponent';



const ProductsAddScreen = () => {

  const { stock: StockDetail, isLoading } = useStockWithDetails();
  const { data: producten, isLoading: ingredientsLoading } = usePoductsQuery();

  if (isLoading || ingredientsLoading ) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Producten laden...</Text>
      </View>
    );
  }

  return (
    <View>
      <Text>We gaan nieuwe producten in de stock opnemen.</Text>
      <Text style={styles.title}>{}</Text>
      <CameraComponent></CameraComponent>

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