import React, {useRef, useState} from 'react'
import {useFormik} from 'formik';
import * as Yup from 'yup';
import { StyleSheet, Text, TouchableOpacity, TextInput, View} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from "@react-navigation/native";
import { DishesStackNavProps } from '../navigation/navigationTypes';
import AppTextInput from '../components/AppTextInput';
import { Entypo , MaterialCommunityIcons} from "@expo/vector-icons";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

const loginValidationScherma = Yup.object().shape({
  email: Yup.string().email("Geef een geldig emailadres").required("Email is verplicht."),
  password: Yup.string().min(8, "Minstens 8 karakters.")
      .matches(/(?=.*[a-z])(?=.*[A-Z])\w+/, "Jouw paswoord moet minstens een hoofletter en kleine letter hebben.")
      .required("Het paswoord is verplicht."),
  })

// voorlopig

const LoginScreen = () => {

  const navigation =
          useNavigation<DishesStackNavProps<"login">["navigation"]>();
  const passwordInputRef = useRef<TextInput>(null);

  const { handleChange, handleSubmit, handleBlur, values, errors, touched } = useFormik({
    validationSchema: loginValidationScherma,
    initialValues: { email: "", password: "" },
    onSubmit: values => {
       //alert(`Email: ${values.email}, Password: ${values.password}`);
       navigation.replace("dishesTab");
    }
  });
// nog referenties instellen
  return (
    <KeyboardAwareScrollView 
   //style= {styles.container}
    // verticaal en horizontaal centreren moet in contentContainerClassName
      contentContainerStyle = {styles.container}
      bottomOffset={150}
    >
      <Text style={styles.ownText}>Welkom</Text>
       {/* icon={(color) => <Entypo name="email"size={18} color={color}/>} */}
      <View style={styles.inputContainer}>
        <AppTextInput
          icon={(color) => <Entypo name="email"size={18} color={color}/>}
          placeholder="Emailadres"
          value={values.email}
          onSubmitEditing={() => {
              passwordInputRef.current?.focus();
            }}
          onChangeText={handleChange("email")}
          onBlur={handleBlur("email")}
          keyboardType="email-address"
          error={errors.email}
          touched={touched.email}
          returnKeyType="next"
        />

        <AppTextInput
          ref={passwordInputRef}
          icon={(color) => <Entypo name="user"size={18} color={color}/>}
          placeholder="Paswoord"
          value={values.password}
          onChangeText={handleChange("password")}
          onBlur={handleBlur("password")}
          secureTextEntry
          returnKeyType="done"
          error={errors.password}
          touched={touched.password}
          submitBehavior="submit"
          onSubmitEditing={() => handleSubmit()}
        />
          <TouchableOpacity
            style={styles.touchable}
            onPress={() => handleSubmit()}
          >
            <Text style={styles.buttonText}>Aanmelden</Text>
          </TouchableOpacity>
        </View>
      <StatusBar style="auto" />
    </KeyboardAwareScrollView>
  );
}


export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems:"center",
    gap: 20,
  },
  inputContainer:{
    width:"80%",
    gap:20
  },
  inputTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
    borderWidth: 1,
    borderColor: "#ffa500",
    borderRadius: 8,
    width: "60%",
  },
  ownText: {
    fontSize: 24,
    marginBottom: 20,
    color: "#ffa500",
  },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
  },
  iconStyle: {
    marginHorizontal: 10,
    color: "#ffa500",
  },
});


