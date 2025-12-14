import React, {useRef } from 'react';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from "@react-navigation/native";
import { useProductsQuery } from '../api/data';
import { useStockWithDetails,useIngredientWithDetails } from '../api/data';

import { StyleSheet, Text, View,Image,  TextInput, ActivityIndicator, TouchableOpacity, TouchableOpacityProps, Button } from 'react-native';
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import AppTextInput from '../components/AppTextInput';
//import * as ImagePicker from 'expo-image-picker';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';

const loginValidationScherma = Yup.object().shape({
  productNaam: Yup.string().required("Het product moet een naam hebben."),
  productCategorie: Yup.string().required("De categorie moet een naam hebben."),
  eenheid: Yup.string().required("Het product moet een eenheid hebben."),
  afbeeldingsNaam: Yup.string().required("Het product moet een afbeelding hebben."),

  productImg: Yup.string().min(8, "Minstens 8 karakters."),

  productPicture: Yup.string().required("Het product moet een afbeelding hebben"),
  })

const ProductsAddScreen = () => {

  const { stock: StockDetail, isLoading } = useStockWithDetails();
  const { data: producten, isLoading: productIsLoading } = useProductsQuery();
  const navigation =
            useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();
  const imagePickerRef = useRef<TextInput>(null);
  const imageNameRef = useRef<TextInput>(null);
  const categorieNaamRef = useRef<TextInput>(null);
  const eenheidsRef = useRef<TextInput>(null);


  if (isLoading || productIsLoading ) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Producten laden...</Text>
      </View>
    );
  }

  const { handleChange, handleSubmit, handleBlur, values, errors, touched } = useFormik({
    validationSchema: loginValidationScherma,
    initialValues: { productNaam: "", afbeeldingsNaam: "" , productImage: null,
                          productCategorie:"" , eenheid: ""   },
    onSubmit: values => {
          navigation.goBack;
        }
      });

  return (
        // verticaal en horizontaal centreren moet in contentContainerClassName

        <KeyboardAwareScrollView 
          contentContainerStyle = {styles.container}
          bottomOffset={150}
        >
            <Text style={styles.title}>Nieuw product toevoegen.</Text>
            <View style={styles.inputContainer}>
            <AppTextInput
              icon={(color) => <AntDesign name="product"size={18} color={color}/>}
              placeholder="Geef naam van het product"
              value={values.productNaam}
              onSubmitEditing={() => {
                  categorieNaamRef.current?.focus();
                }}
              onChangeText={handleChange("productNaam")}
              onBlur={handleBlur("productNaam")}
              error={errors.productNaam}
              touched={touched.productNaam}
              returnKeyType="next"
            />
            <AppTextInput
              ref={categorieNaamRef}
              icon={(color) => <MaterialIcons name="category"size={18} color={color}/>}
              placeholder="Geef de categorie"
              value={values.productCategorie}
              onSubmitEditing={() => {
                  eenheidsRef.current?.focus();
                }}
              onChangeText={handleChange("productCategorie")}
              onBlur={handleBlur("productCategorie")}
              error={errors.productCategorie}
              touched={touched.productCategorie}
              returnKeyType="next"
            />
            <AppTextInput
              ref={eenheidsRef}
              icon={(color) => <Entypo name="ruler" size={18} color={color} />}
              placeholder="gram / cl / stuks / el / ..."
              value={values.eenheid}
              onSubmitEditing={() => {
                  imageNameRef.current?.focus();
                }}
              onChangeText={handleChange("eenheid")}
              onBlur={handleBlur("eenheid")}
              error={errors.eenheid}
              touched={touched.eenheid}
              returnKeyType="next"
            />
            <View style={styles.textContainer}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate("camera", {from: "productAdd"})} 
                  >
                  <Entypo name="camera" size={18} color={"#ffa500"} />
              
                </TouchableOpacity>
                <Text style={styles.fakePlaceHoldertext}>
                  Tik op de de camera voor de afbeelding.
                </Text>
            </View>
            
              {/* <ImagePicker
                ref={imagePickerRef}
              
            >
            

            </ImagePicker> */}
            <AppTextInput
              ref = {imageNameRef}
              icon={(color) => <FontAwesome name="picture-o" size={18} color={color}/>}
              placeholder="Afbeeldingsbestand"
              value={values.afbeeldingsNaam}
              onChangeText={handleChange("afbeeldingsNaam")}
              onBlur={handleBlur("afbeeldingsNaam")}
              error={errors.afbeeldingsNaam}
              touched={touched.afbeeldingsNaam}
              returnKeyType="done"
              submitBehavior="submit"
              onSubmitEditing={() => handleSubmit()}
            />
            <TouchableOpacity
              style={styles.touchable}
              onPress={() => handleSubmit()}
            >
              <Text style={styles.buttonText}>Toevoegen</Text>
            </TouchableOpacity>
          </View>
          <StatusBar style="auto" />
                            
        </KeyboardAwareScrollView>


  )
}

export default ProductsAddScreen

const styles = StyleSheet.create({
   container: {
    flex: 1,
    justifyContent: "flex-start",
    backgroundColor: "white",
    alignItems:"center",
    gap: 20,

  },
  inputContainer:{
    width:"80%",
    gap:20
  },
  textContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: 50,
    borderColor: "#ffa500",
    borderRadius: 8,
    paddingHorizontal: 5,
  },

  fakePlaceHoldertext:{
    fontFamily: "AppFont",
    color: "#FFDC94",
    flexDirection: "row",
    justifyContent: "flex-start"
  },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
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
  buttonText: {
    color: "white",
    fontSize: 18,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },

})