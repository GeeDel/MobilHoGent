import React from 'react';
import { useRoute } from "@react-navigation/native";
import { StyleSheet, Text, View,Image,  ActivityIndicator, TouchableOpacity } from 'react-native';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import { useStockWithDetails,useIngredientWithDetails, useDishWithDetails, useDishesQuery } from '../api/data';
import { useProductsQuery ,  useStockQuery} from '../api/data';
// tijdelijk
import { collection, addDoc } from "firebase/firestore";
import { db } from "../config/firebase";

// tijdelijk
import { Dish, Product, StockItem, StockDetail, DishWithDetails, IngredientDetail } from "../api/dataTypes";

  //

const seedData = async () => {


  try {
        // dishes
        if (dishes){
        for (const dish of dishes) {
          await addDoc(collection(db, "dishes"), dish);
        }
        }

        // stock
        if(stock)
        {
        for (const stockItem of stock) {
          await addDoc(collection(db, "stock"), stockItem);
        }
      }
        console.log("Mockdata toegevoegd!");
      } catch (err) {
        console.error("Error seeding data", err);
      }
};

const StockAddScreen = () => {
// tijdelijk
// tijdelijk
  const { data: dishes, isLoading: dishesLoading } = useDishesQuery();
  const { data: stock, isLoading: stockLoading } = useStockQuery();


//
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

      <TouchableOpacity
         onPress=  {() => seedData()} >
        <Text style={{backgroundColor:"red"}}>Start</Text>
      </TouchableOpacity>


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
    fontSize: 25,
    color: "#ffa500",
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },

});