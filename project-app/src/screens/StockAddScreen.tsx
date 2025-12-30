import React, {useState} from 'react';
import { useNavigation, useRoute } from "@react-navigation/native";
import { StyleSheet, Text, View,Image,  ActivityIndicator, TouchableOpacity, Modal } 
          from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import { useProductsQuery ,  useStockQuery, useStockWithDetails} from '../api/data';
import {useFormik} from 'formik';
import * as Yup from 'yup';
// tijdelijk
import { collection, addDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import Foundation from '@expo/vector-icons/Foundation';
import {WebView} from "react-native-webview"
import { SafeAreaView } from 'react-native-safe-area-context';
//
const generalOrderUrl= "https://www.collectandgo.be/nl/levering-aan-huis"; // tijdelijk


const stockValidationScherma = Yup.object().shape({
  productNaam: Yup.string().required("Het product moet een naam hebben."),
  productCategorie: Yup.string().required("De categorie moet een naam hebben."),
  eenheid: Yup.string().required("Het product moet een eenheid hebben."),
  imageUri:  Yup.string().required("Afbeelding is verplicht"),
  })



const StockAddScreen = () => {

  const { data: stock, isLoading: stockLoading } = useStockQuery();


    // Gebruik useRoute om de parameters te lezen
  const route = useRoute<DishesStackNavProps<"productAdd">["route"]>();
  const { productId } = route.params || {};
  const navigation = useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();
  const { stock: StockDetail, isLoading: isStockLoading } = useStockWithDetails();
//  const { data: products, isLoading: productsLoading } = useProductsQuery();
  
  if (isStockLoading  ) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Ingrediënten laden...</Text>

      </View>
    );
  }
  const stockProductDetail  = StockDetail?.find(item => item.Stockproduct.id === productId);
  //const product = products?.find(p => p.id === productId);
  const [ serverError, setServerError] = useState<boolean>(false);

  const [webVisible, setWebVisible] = useState<boolean>(false);
  const [webOrdered, setWebOrdered] = useState<boolean>(false);

  interface FormikValues {
    quantity: number;
    expiryDate: Date | null;
  };

  const handleAddeStock = async (values: FormikValues) => {
    try {
      if (!stockProductDetail) {
        throw new Error("Stock product detail not found");
      }
      const stockRef = collection(db, "stock");
      const newStock = {
                expiryDate: new Date().toLocaleDateString("nl-BE"), // values.expiryDate.toLocaleDateString('nl-BE'),
        id: generateNextAvailableId(),
        minStock: stockProductDetail.minStock,
        productId: productId,
        quantity: 0,  // values.quantity,
      };
//      await addDoc(stockRef, newStock );
      setWebOrdered(false);
    } catch (error) {
      console.error("Fout bij het bijwerken van de voorraad:", error);
      setServerError(true);
    }
  }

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

  const { handleChange, handleSubmit, handleBlur, values, errors, touched , setFieldValue} = useFormik({
    validationSchema: stockValidationScherma,
    initialValues: { quantity: 0, expiryDate: null },
    onSubmit: (values) => { handleAddeStock(values) }  
  });

  return (
    <SafeAreaView style={styles.container}>
      { (serverError) && (
          <View style={styles.errorTextContainer}>
            <TouchableOpacity 
              onPress={() => setServerError(false)} 
            >
                <AntDesign name="close-square" size={24} color="white" style={{position:"absolute", right:5, top:5}} />
          </TouchableOpacity>
              <Text>Serverfout</Text>
          </View>
        )
        }

      <Text style={styles.title}>Bestel {stockProductDetail?.Stockproduct.name}</Text>
      <Image source={{ uri: stockProductDetail?.Stockproduct.image }} style={styles.itemImg} />
      <Text style={styles.description}>Huidige hoeveelheid in voorraad: {stockProductDetail?.quantity} {stockProductDetail?.unit}</Text> 
      <Text style={styles.description}>Minimale voorraad: {stockProductDetail?.minStock} {stockProductDetail?.unit}</Text>
      {/* // hoeveelheid, minStock ???? en vervaldatum opvragen */}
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
        <WebView  source={{uri: stockProductDetail?.Stockproduct ?.bestelUrl || generalOrderUrl}} />
              <TouchableOpacity 
              style={styles.touchable}
              onPress={() => {
                setWebVisible(false);
                setWebOrdered(true);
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

      {(webOrdered) && (
        <View style={styles.center}>
          <MaterialCommunityIcons name="check-circle-outline" size={80} color="#4BB543" />
          <Text style={{fontSize:18, marginTop:10}}>Bestelling geplaatst!</Text>
          <Text>{stockProductDetail?.Stockproduct?.name} zal worden toegevoegd </Text>
          <Text>met id: {generateNextAvailableId()}, productId: {productId} </Text>
          <Text>Vervaldatum: {new Date(new Date().setDate(new Date().getDate() + 100)).toLocaleDateString("nl-BE")}</Text>
        </View>
      )}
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
