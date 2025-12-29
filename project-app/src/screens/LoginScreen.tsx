import React, {useRef, useState} from 'react'
import {useFormik} from 'formik';
import * as Yup from 'yup';
import { StyleSheet, Text, TouchableOpacity, TextInput, View, Keyboard, Alert} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AppTextInput from '../components/AppTextInput';
import { Entypo } from "@expo/vector-icons";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { signInWithEmailAndPassword , sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../config/firebase";

const loginValidationScherma = Yup.object().shape({
  email: Yup.string().email("Geef een geldig emailadres").required("Email is verplicht."),
  password: Yup.string().min(8, "Minstens 8 karakters.")
      .matches(/(?=.*[a-z])(?=.*[A-Z])\w+/, "Jouw paswoord moet minstens een hoofletter en kleine letter hebben.")
      .required("Het paswoord is verplicht."),
  })



const LoginScreen = () => {
  
  const passwordInputRef = useRef<TextInput>(null);
  const [loginError, setLoginError] = useState(false);
  const [emailIsEmpty, setEmailIsEmpty] = useState(false);
  const [passwordResetSent, setPasswordResetSent] = useState(false);

  const { handleChange, handleSubmit, handleBlur, values, errors, touched } = useFormik({
    validationSchema: loginValidationScherma,
    initialValues: { email: "", password: "" },
    onSubmit: async (values) => {
      try {
        await signInWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );
        setLoginError(false);
      } catch (error) {
        setLoginError(true);
        }
    },
  });


   const handleForgotPassword = async (email:string) => {
        if (!email) {
          setEmailIsEmpty(true);
          return;
        }
        setEmailIsEmpty(false);
        try{
          await sendPasswordResetEmail(auth, email,
              {
                url: "https://project-app-b5bd8.web.app/login",
                handleCodeInApp: false,
              });
          setPasswordResetSent(true);             
          } catch (error) {
              setLoginError(true);
              console.log(error);
          }
    };


  return (
    <KeyboardAwareScrollView 
    // verticaal en horizontaal centreren moet in contentContainerClassName
      contentContainerStyle = {styles.container}
      bottomOffset={150}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.ownText}>Welkom</Text>
       {/* icon={(color) => <Entypo name="email"size={18} color={color}/>} */}
      <View style={styles.inputContainer}>
        <AppTextInput
          icon={(color) => <Entypo name="email"size={18} color={color}/>}
          placeholder="Emailadres"
          value={values.email}
          onChangeText={handleChange("email")}
          onBlur={handleBlur("email")}
          keyboardType="email-address"
          error={errors.email}
          touched={touched.email}
          returnKeyType="next"
          onSubmitEditing={() => {
              passwordInputRef.current?.focus();
            }}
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
          onSubmitEditing={() => 
              { handleSubmit() }
          }
        />
        { loginError &&  (
          <View style={styles.errorTextContainer} >
            <Text style={styles.errorText}>Deze gebruikersgegevens zijn niet gekend.</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.touchable}
          onPress={() => { handleSubmit() }}
        >
            <Text style={styles.buttonText}>Aanmelden</Text>
        </TouchableOpacity>

        <TouchableOpacity
            onPress={ () => { 
              Keyboard.dismiss();
              handleForgotPassword(values.email);  } }
          >
          <Text style={styles.linkText}>Wachtwoord vergeten?</Text>
        </TouchableOpacity>
        { emailIsEmpty &&  (
          <View style={styles.errorTextContainer} >
            <Text style={styles.errorText}>Gelieve jouw emailadres in te vullen om paswoord te herstellen.</Text>
          </View>
        )}
        { passwordResetSent &&  (
          <View style={styles.infoTextContainer}>
            <FontAwesome name="info-circle" size={24} color="#ffa500" />
            <TouchableOpacity   style={{position:"absolute", right:5, top:5}}
              onPress={() => setPasswordResetSent(false)} 
            >
              <AntDesign name="close-square" size={24} color="#ffa500"  />
            </TouchableOpacity>
            <Text style={styles.ownText}>Er is een mail verzonden naar {values.email} met een link om paswoord te herstellen. </Text>
            <Text style={styles.ownText}>Controleer jouw email. Kijk eventueel ook in de spam-map.</Text>
          </View>
        )
        }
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
  errorTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
  },
  infoTextContainer: {
    alignItems: "flex-start",
    backgroundColor:"#FFF4E5",
    marginBottom: 10,
    padding: 10,
    borderColor: "#ffa500",
    borderWidth: 1,
    borderRadius: 8,
  },
  ownText: {
    fontFamily: "AppFont",
    fontSize: 16,
    marginBottom: 20,
    color: "#ffa500",
  },
  linkText: {
    fontFamily: "AppFont",
    fontSize: 16,
    color: "#ffa500",
    textDecorationLine: "underline",
  },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    fontFamily: "AppFont",
    color: "white",
    fontSize: 18,
  },
  iconStyle: {
    marginHorizontal: 10,
    color: "#ffa500",
  },
  errorText: {
    fontFamily: "AppFont",
    color: "red",
    marginTop: 4,
    fontSize: 12,
    textAlign: "left",
  },
});


