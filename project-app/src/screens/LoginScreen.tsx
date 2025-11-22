import React, {useRef, useState} from 'react'
import {useFormik} from 'formik';
import * as Yup from 'yup';
import { StyleSheet, Text, View , TouchableOpacity, TextInput, Button} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView  } from 'react-native-safe-area-context';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import { Entypo as Icon } from '@expo/vector-icons';

const loginValidationScherma = Yup.object().shape({
  email: Yup.string().email("Geef een geldig emailadres").required("Email is verplicht."),
  password: Yup.string().min(8, "Minstens 8 karakters.")
      .matches(/(?=.*[a-z])(?=.*[A-Z])\w+/, "Jouw paswoord moet minstens een hoofletter en kleine letter hebben.").required(),
  })

const LoginScreen = () => {

  const navigation =
          useNavigation<DishesStackNavProps<"Login">["navigation"]>();
  const passwordInputRef = useRef<TextInput>(null);

  const { handleChange, handleSubmit, handleBlur, values, errors, touched } = useFormik({
    validationSchema: loginValidationScherma,
    initialValues: { email: "", password: "" },
    onSubmit: values => {
       alert(`Email: ${values.email}, Password: ${values.password}`);
       navigation.replace("dishesTab");
    }
  });




  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.ownText}>Welkom</Text>
      <View style={styles.inputTextContainer}>
        <Icon name="mail" size={24} color="#ffa500" style={{marginHorizontal: 10}}/>
        <TextInput
          style={{color:"#ffa500"}}
          placeholder="Emailadres"
          placeholderTextColor="#FFDC94"
          value={values.email}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          keyboardType="email-address"
          returnKeyType="next"
          onSubmitEditing={() => passwordInputRef.current?.focus()}
          onChangeText={handleChange("email")}
          onBlur={handleBlur('email')}
        />
      </View>
      <View>
        {touched.email && errors.email && (
          <Text style={{color: 'red'}}>{errors.email}</Text> 
        )}
        </View>
      <View style={styles.inputTextContainer}>
        <Icon name="lock" size={24} color="#ffa500" style={{marginHorizontal: 10}}/>
        <TextInput
          style={{color:"#ffa500"}}
          ref={passwordInputRef}
          value={values.password}
          onChangeText={handleChange("password")}
          secureTextEntry
          placeholder="Paswoord"
          placeholderTextColor={"#FFDC94"}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="password"
          returnKeyType="go"
          onBlur={handleBlur("password")}
          onSubmitEditing={() => handleSubmit() }
        />

      </View>
      <View>
        {touched.password && errors.password && (
            <Text style={{color: 'red'}}>{errors.password}</Text> 
        )}
      </View>

      <TouchableOpacity

        style={styles.touchable}
        onPress={() => handleSubmit()}
      >
        <Text style={styles.buttonText}>Aanmelden</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}


export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center", // verticaal centreren
    alignItems: "center",     // horizontaal centreren
    gap: 20,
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
    width: "60%",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
  },
});


