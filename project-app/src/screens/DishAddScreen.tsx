import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import formik from 'formik';
import * as Yup from 'yup';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import Entypo from '@expo/vector-icons/Entypo';
import AppTextInput from "../components/AppTextInput";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";


// eventueel later toe te voegen
// navigation.navigate("Camera", { from: "dishAdd" });

const canAddIngrdient = true;

const DishAddScreen = () => {

  const navigation =
            useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();

  return (
      <KeyboardAwareScrollView 
      // verticaal en horizontaal centreren moet in contentContainerClassName
        contentContainerStyle = {styles.container}
        bottomOffset={150}
      > 
        <Text style={styles.title}>Nieuw gerecht toevoegen.</Text>
        <View style={styles.inputContainer}>
          <AppTextInput
            placeholder="Naam gerecht"
          />

          <AppTextInput
            placeholder="Afbeelding"
            keyboardType="web-search"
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
        <TouchableOpacity
          style={styles.touchable} >
          <Text style={styles.buttonText}>Toevoegen</Text>
        </TouchableOpacity>

      </View>
      <StatusBar style="auto" />
    </KeyboardAwareScrollView>

  )
}

export default DishAddScreen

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
})