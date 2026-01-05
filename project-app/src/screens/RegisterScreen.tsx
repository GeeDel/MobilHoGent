import React, {useRef, useState} from 'react'
import {useFormik} from 'formik';
import * as Yup from 'yup';
import { StyleSheet, Text, TouchableOpacity, TextInput, View, Image} from 'react-native';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import { StatusBar } from 'expo-status-bar';
import AppTextInput from '../components/AppTextInput';
import CameraModal from "../components/CameraModal";
import { AntDesign, Entypo } from "@expo/vector-icons";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { createUserWithEmailAndPassword, updateProfile, sendEmailVerification } from "firebase/auth";
import { auth } from "../config/firebase";
import { getStorage, ref, uploadBytes } from 'firebase/storage';
import { useNavigation } from '@react-navigation/native'; 
import { uploadWithProgress } from '../services/imageService';


const registerValidationSchema = Yup.object().shape({
  email: Yup.string().email("Geef een geldig emailadres").required("Email is verplicht."),
  password: Yup.string().min(8, "Minstens 8 karakters.")
      .matches(/(?=.*[a-z])(?=.*[A-Z])\w+/, "Jouw paswoord moet minstens een hoofletter en kleine letter hebben.")
      .required("Het paswoord is verplicht."),
    confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Wachtwoorden komen niet overeen")
    .required("Bevestig je wachtwoord"), 

  });

// voorlopig vast 
const userImage = "https://cdn-icons-png.flaticon.com/512/51/51256.png";

const defaultUserImage = "https://cdn-icons-png.flaticon.com/512/51/51256.png";

// https://static.thenounproject.com/png/4216248-200.png
//   https://www.svgrepo.com/show/384670/account-avatar-profile-user.svg
const RegisterScreen = () => {

  const navigation = useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();
  
  const passwordInputRef = useRef<TextInput>(null);
  const confirmInputRef = useRef<TextInput>(null);
  const displayNameRef = useRef<TextInput>(null);
  const [isRegisterError, setIsRegisterError] = useState(false);
  // state gebruiken bij cameramodal
  const [modalVisible, setModalVisible] = useState(false);
  const [pictureUri, setPictureUri] = useState(userImage);
  const [camType, setCamType] = useState("back");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [verificationSent, setVerificationSent] = useState(false);


  const { handleChange, handleSubmit, handleBlur, values, errors, touched } = useFormik({
    initialValues: {
      email: "",
      password: "",
      confirmPassword: "",
      displayName: "",
    },
    validationSchema: registerValidationSchema,
    onSubmit: async (values) => {
      // kopie wordt gemaakt in uploadedwithprogress
      try {
        const createdUser = await createUserWithEmailAndPassword(auth, values.email, values.password);
        await sendEmailVerification(auth.currentUser!,
          {
            url: "https://project-app-b5bd8.web.app/register",
            handleCodeInApp: false,
          });
          setVerificationSent(true);

        //  21-12-2025   const auth = getAuth();
        const uploadedUrl = await uploadWithProgress(
            pictureUri,
            "users",
            (p) => setUploadProgress(p),
        );
        const user = createdUser.user;
        await updateProfile(user,
          {
            displayName: values.displayName,
            photoURL: uploadedUrl,
          }
        )

      } catch (error) {
        setIsRegisterError(true);
        console.log(error);
      }
    },
  });



return(
<KeyboardAwareScrollView 
    // verticaal en horizontaal centreren moet in contentContainerClassName
      contentContainerStyle = {styles.container}
      bottomOffset={150}
    >
      <Text style={styles.title}>Maak gebruiker aan</Text>
      {/* icon={(color) => <Entypo name="email"size={18} color={color}/>} */}
      <View style={styles.inputContainer}>
        <AppTextInput
          icon={(color) => <Entypo name="email"size={18} color={color}/>}
          placeholder="Emailadres van de nieuwe gebruiker"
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
          ref={displayNameRef}
          icon={(color) => <Entypo name="user"size={18} color={color}/>}
          placeholder="Geef je gebruikersnaam."
          value={values.displayName}
          onChangeText={handleChange("displayName")}
          onBlur={handleBlur("displayName")}
          keyboardType="email-address"
          error={errors.displayName}
          touched={touched.displayName}
          returnKeyType="done"
          submitBehavior="submit"
          onSubmitEditing={() => 
              { handleSubmit() }
          }
        />

        <AppTextInput
          ref={passwordInputRef}
          icon={(color) => <MaterialIcons name="password"size={18} color={color}/>}
          placeholder="Paswoord"
          value={values.password}
          onChangeText={handleChange("password")}
          onBlur={handleBlur("password")}
          secureTextEntry
          returnKeyType="next"
          error={errors.password}
          touched={touched.password}
          onSubmitEditing={() => {
              confirmInputRef.current?.focus();
            }}
        />
        <AppTextInput
          ref={confirmInputRef}
          icon={(color) => <MaterialIcons name="password"size={18} color={color}/>}
          placeholder="Bevestig paswoord"
          value={values.confirmPassword}
          onChangeText={handleChange("confirmPassword")}
          onBlur={handleBlur("confirmPassword")}
          secureTextEntry
          returnKeyType="done"
          error={errors.confirmPassword}
          touched={touched.confirmPassword}
          onSubmitEditing={() => {
              displayNameRef.current?.focus();
            }}
        />
        <TouchableOpacity
            onPress={() => setModalVisible(true)}  
        >
          <Entypo name="camera" size={32} color={"#ffa500"} />
          <Text style={styles.text}>
            Tik op de de camera om foto te maken.
          </Text>     
        </TouchableOpacity>
        <View style={styles.row}>
            <Image
                source= {{uri: pictureUri}}
                style= {styles.dishImg}
            />

        </View>
        {/* Modal voor camera toevoegen */}
        <CameraModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          camType={camType}
          onConfirm={ (takenPicture) => {setPictureUri(takenPicture)}}
        />        
        { isRegisterError &&  (
          <View style={styles.errorTextContainer} >
            <Text style={styles.errorText}>Fout bij het aanmaken.</Text>
          </View>
        )
        }
        <TouchableOpacity
          style={styles.touchable}
          onPress={() =>
              { handleSubmit() }
          }
        >
            <Text style={styles.buttonText}>Aanmaken</Text>
          </TouchableOpacity>
        { verificationSent &&  (
          <View style={styles.errorTextContainer}>
            <TouchableOpacity 
              onPress={() => setVerificationSent(false)} 
            >
                <AntDesign name="close-square" size={24} color="white" style={{position:"absolute", right:5, top:5}} />
            </TouchableOpacity>
              <Text>Verificatie email verzonden. Controleer eerst je inbox.</Text>
          </View>
        )}

      </View>
      <StatusBar style="auto" />
    </KeyboardAwareScrollView>
    )
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems:"center",
    gap: 20,
  },
  title: {
    fontFamily: "AppFont",
    fontSize: 25,
    color: "#ffa500",
    marginBottom: 10,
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
  dishImg: {
      height: 100,
      width: 100,
      borderRadius: 30,
      color: "#ffa500",
      marginRight:10,
  },
  errorTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
  },
  text: {
    fontFamily: "AppFont",
    fontSize: 14,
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
  errorText: {
    fontFamily: "AppFont",
    color: "red",
    marginTop: 4,
    fontSize: 12,
    textAlign: "left",
  },
  row: {
  flexDirection: "row",
  alignItems: "center",
  marginHorizontal: 20,
  marginVertical: 10,
  gap:4,
},
});


