import React, {useState} from 'react';
import { useNavigation, useRoute } from "@react-navigation/native";
import { StyleSheet, Text, View,Image,  ActivityIndicator, TouchableOpacity, Modal } 
          from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import { useStockWithDetails,useIngredientWithDetails, useDishWithDetails, useDishesQuery } from '../api/data';
import { useProductsQuery ,  useStockQuery} from '../api/data';
// tijdelijk
import { collection, addDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import Foundation from '@expo/vector-icons/Foundation';
import {WebView} from "react-native-webview"


// tijdelijk
import { Dish, Product, StockItem, StockDetail, DishWithDetails, IngredientDetail } from "../api/dataTypes";
import { set } from '../store/quote/slice';
import { SafeAreaView } from 'react-native-safe-area-context';

  //


const generalOrderUrl= "https://www.collectandgo.be/nl/levering-aan-huis"; // tijdelijk




const StockAddScreen = () => {
// tijdelijk
// tijdelijk
  const { data: dishes, isLoading: dishesLoading } = useDishesQuery();
  const { data: stock, isLoading: stockLoading } = useStockQuery();


    // Gebruik useRoute om de parameters te lezen
  const route = useRoute<DishesStackNavProps<"productAdd">["route"]>();
  const navigation =
            useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();
  const { productId } = route.params || {};
  const { stock: StockDetail, isLoading } = useStockWithDetails();
  const { data: products, isLoading: productsLoading } = useProductsQuery();

  const [ serverError, setServerError] = useState<boolean>(false);
  

  if (isLoading || productsLoading ) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Ingrediënten laden...</Text>

      </View>
    );
  }
  const productDetail  = StockDetail?.find(item => item.id === productId);
  const product = products?.find(p => p.id === productId);
  const [webVisible, setWebVisible] = useState<boolean>(false);
   

  console.log("productDetail in StockAddScreen", productDetail);

  interface FormikValues {
    productNaam: string,
    path: string,
    eenheid: string,
    afbeeldingsNaam: string,
    productCategorie: string,
  };

  const generateNextAvailableId = ()=> {
    const ids = stock?.map(p => p.id).sort((a, b) => a - b);
    if (ids?.length === 0 || ids === undefined) {
      return 1;
    }
  
    for (let i = 0; i < ids.length; i++) {
      const expectedId = i + 1;
      
      if (ids[i] !== expectedId) {
        return expectedId; // Gat gevonden!
      }
    }
    return ids[ids.length - 1] + 1;
  };

  return (
    <SafeAreaView style={styles.container}>
    { (serverError) && (
        <TouchableOpacity style={styles.errorTextContainer}
          onPress={() => setServerError(false)} 
        >
            <Text>Serverfout</Text>
          <AntDesign name="close" size={24} color="white" style={{position:"absolute", right:5, top:5}} />
        </TouchableOpacity>
    )
    }

      <Text style={styles.title}>Bestel {product?.name}</Text>
      <Image source={{ uri: product?.image }} style={styles.itemImg} />
      <Text style={styles.description}>Huidige hoeveelheid in voorraad: {productDetail?.quantity} {productDetail?.unit}</Text> 
      <Text style={styles.description}>Minimale voorraad: {productDetail?.minStock} {productDetail?.unit}</Text>
                {/* <AppTextInput
            icon = { (color)  => <Foundation name="web" size={18} color={color} />} 
            value= {values.imageUrl}
            touched={touched.imageUrl}
            error={errors.imageUrl}
            onFocus={ async () => {
              setWebVisible(true);
              const clipImg = await Clipboard.getImageAsync({ format: 'png' });
              console.log("klembord", clipImg);
            }}
            returnKeyType="none"
            placeholder="Tik in het veld en haal afbeelding op."
            onSubmitEditing={() => handleSubmit()}

          /> */}
      <Modal
        visible= {webVisible}
        animationType="fade"
      >
        <View   style={styles.webModal}>
        <WebView  source={{uri: product?.bestelUrl || generalOrderUrl}} />
              <TouchableOpacity 
              style={styles.touchable}
              onPress={() => {
                setWebVisible(false);
                }}>
                <Text style={styles.confirmYes}>Terug</Text>
              </TouchableOpacity>
        </View>
      </Modal>
      <TouchableOpacity
        onPress= {() => setWebVisible(true)}
        style={styles.touchable} >
        <Text style={styles.buttonText}>Bestellen</Text>
      </TouchableOpacity>
      <View style={styles.blockLeft}>
        <TouchableOpacity
          onPress= {() => navigation.goBack()}
          style={styles.touchable} >
          <Text style={styles.buttonText}>Terug</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />


    </SafeAreaView>
  )

}

export default StockAddScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    backgroundColor: "white",
    alignItems:"center",
    gap: 20,

  },
  itemImg: {
    width: 150,
    height: 150,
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
  buttonText: {
    color: "white",
    fontSize: 18,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  errorTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
    backgroundColor:"#FF8A8A",
    marginBottom: 10
  },
  webModal: { flex: 1, backgroundColor: "white", padding: 20 , width: "100%"},
  confirmYes: { color: "white", fontWeight: "bold", fontSize: 22 },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  blockLeft: {
    position: "absolute",
    bottom: 20,
    left: 20,
    width: 120,
    height: 120,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
});
