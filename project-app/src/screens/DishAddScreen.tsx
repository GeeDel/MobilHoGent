import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import formik from 'formik';
import * as Yup from 'yup';
import AppTextInput from "../components/AppTextInput";


const canAddIngrdient = true;

const DishAddScreen = () => {
  return (
    <View>
      <Text>Voeg gerecht toe</Text>

      <AppTextInput
        placeholder="Naam gerecht"
      />

      <AppTextInput
        placeholder="Afbeelding"
        keyboardType="web-search"
      />
      

    </View>
  )
}

export default DishAddScreen

const styles = StyleSheet.create({})