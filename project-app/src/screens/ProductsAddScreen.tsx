import React from 'react';
import { useNavigation, useRoute } from "@react-navigation/native";
import { StyleSheet, Text, View } from 'react-native';
import { DishesStackNavProps } from '../navigation/navigationTypes';

const ProductsAddScreen = () => {
    // Gebruik useRoute om de parameters te lezen
  const route = useRoute<DishesStackNavProps<"productAdd">["route"]>();
console.log(route);
  const navigation = useNavigation<DishesStackNavProps<"productAdd">["navigation"]>();
  const { productId, product } = route.params || {};
  return (
    <View>
      <Text>ProductsAddScreen</Text>
      <Text>Product ID: {productId}</Text>
      <Text>Product Name: {product ? product.quantity : 'No product provided'}</Text> 
    </View>
  )
}

export default ProductsAddScreen

const styles = StyleSheet.create({})