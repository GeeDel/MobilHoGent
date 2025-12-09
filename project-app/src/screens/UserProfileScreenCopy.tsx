import React, {useState, useRef} from 'react';
import { signOut, updateProfile } from "firebase/auth";
import { auth } from "../config/firebase";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView  } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native'; 
import { DishesStackNavProps } from '../navigation/navigationTypes';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import AppTextInput from '../components/AppTextInput';
import { Entypo } from "@expo/vector-icons";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';


const loginValidationScherma = Yup.object().shape({
  name: Yup.string().min(2).required("Email is verplicht."),
  email: Yup.string().email("Geef een geldig emailadres").required("Email is verplicht."),
  password: Yup.string().min(8, "Minstens 8 karakters.")
      .matches(/(?=.*[a-z])(?=.*[A-Z])\w+/, "Jouw paswoord moet minstens een hoofletter en kleine letter hebben.")
      .required("Het paswoord is verplicht."),
  photoUrl: Yup.string().required("Het product moet een afbeelding hebben"),
  
})


// voorlopig vast 
const defaultUserImage = "https://cdn-icons-png.flaticon.com/512/51/51256.png";


// https://static.thenounproject.com/png/4216248-200.png
//   https://www.svgrepo.com/show/384670/account-avatar-profile-user.svg

const handleLogout = async () => {
    try {
      await signOut(auth);
      // De auth state change wordt automatisch afgehandeld door App.tsx
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };



const UserProfileScreen = () => {
  const currentUser = auth.currentUser;
  const navigation = useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();

  const register =  () => navigation.navigate("register");
  const [isUpdateError, setIsUpdateError] = useState(false);
  const [input, setInput] = useState(
    {
      displayName: currentUser?.displayName,
      email: currentUser?.email,
      photoUrl: currentUser?.photoURL,
    }
  );
  const emailInputRef = useRef<TextInput>(null);

  const handleUpdate = async (values: any) => {
    console.log("handleUpdate")
    if(currentUser)
    {
              setInput( i  => ({ ...i,
        displayName: values.displayName, 
        email: values.email,
        photoUrl: values.imageUri
      }
      ));
      const newUser = {
                displayName: "Geert", 
        email: values.email,
        photoUrl: values.imageUri
      }
          console.log("if currentUser", currentUser);
          console.log("=============================================");
          console.log("input", input);
          console.log("new user", newUser);

        try {
          await updateProfile(currentUser, newUser )
        } catch (error) {
          setIsUpdateError(true);
          console.log(error);
        }
      }
    }


    const { handleChange, handleSubmit, handleBlur, values, errors, touched } = useFormik({
      validationSchema: loginValidationScherma,
      initialValues: { email: currentUser?.email, displayName: currentUser?.displayName, imageUri: currentUser?.photoURL},
      onSubmit:  (values) =>  { 
              console.log("onSubmit", input);

        setInput( i  => ({ ...i,
        displayName: values.displayName, 
        email: values.email,
        photoUrl: values.imageUri
      }
      ));
    }
      ,
    });

    
  
  return (
          <KeyboardAwareScrollView 
          // verticaal en horizontaal centreren moet in contentContainerClassName
            contentContainerStyle = {styles.container}
            bottomOffset={150}
          >      <Text style={styles.subTitle}>Aangemeld met:</Text>
      <Text style={styles.subTitle}>{currentUser?.displayName ? currentUser.displayName : currentUser?.email }</Text>

       {currentUser?.photoURL ? <Text>{currentUser.photoURL}</Text> : <Text>Geen gebruiker</Text>}


   <Image
          source= {{uri:currentUser?.photoURL || defaultUserImage}}
          style= {styles.dishImg}
        />
          <TouchableOpacity
            onPress={() => navigation.navigate("camera", {from: "productAdd"})} 
          >
            <Entypo name="camera" size={32} color={"#ffa500"} />
            <Text style={styles.fakePlaceHoldertext}>
              Tik op de de camera om foto te maken.
            </Text>     
          </TouchableOpacity>

        <AppTextInput
          icon={(color) => <MaterialCommunityIcons name="rename"size={18} color={color}/>}
          placeholder={currentUser?.displayName?.toString()}
          value={currentUser?.displayName?.toString()}

          onChangeText={handleChange("displayName")}
          onBlur={handleBlur("displayName")}
          keyboardType="default"
          error={errors.displayName}
          touched={touched.displayName}
          returnKeyType="next"
          submitBehavior='submit'
          onSubmitEditing={() => handleSubmit()}
        />
        <AppTextInput
          ref={emailInputRef}
          icon={(color) => <Entypo name="email"size={18} color={color}/>}
          placeholder={currentUser?.email?.toString()}
          value={currentUser?.email?.toString()}
          onChangeText={handleChange("email")}
          onBlur={handleBlur("email")}
          keyboardType="email-address"
          error={errors.email}
          touched={touched.email}
          submitBehavior='submit'
          onSubmitEditing={() => handleSubmit()}
        /> 
        <Text style={styles.dimmed}> Email geverifieerd: {currentUser?.emailVerified ? "Ja" : "Nee" }</Text>
        { isUpdateError &&  (
          <View style={styles.errorTextContainer} >
            <Text style={styles.errorText}>Fout bij het aanmaken.</Text>
          </View>   ) }
          { (touched.email || touched.displayName) && (
            <TouchableOpacity
            style={{flex:1, flexDirection:"row", alignSelf:"flex-end", backgroundColor: "green"}}
            onPress={() => handleUpdate(values) }
            
          >
            <MaterialIcons name="fiber-new" size={28} color="yellow" style={{ marginRight: 8 }} />
            <MaterialCommunityIcons 
              name="content-save-all-outline" 
              size={52} 
              color="white" 
            />
          </TouchableOpacity>     )}


     
          


          </KeyboardAwareScrollView>
  );
}


export default UserProfileScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems:"center",
    gap: 20,
    margin:40,
  },
  userContainer: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    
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
      color: "#FFDC94",
      flexDirection: "row",
      justifyContent: "flex-start"
  },
  title: {
    fontSize: 25,
    color: "#ffa500",
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 18,
    color: "#ffa500",
    marginVertical: 10,
  },

  dimmed:{
    fontSize:18,
    fontStyle: "italic",
    color: "#FFDC94",
    marginVertical: 10,
  },
  dishImg: {
    height: 60,
    width: 60,
    borderRadius: 30,
  },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    flex:1
  },
    buttonText: {
    color: "white",
    fontSize: 18,
  },
    errorTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
  },
    errorText: {
    color: "red",
    marginTop: 4,
    fontSize: 12,
    textAlign: "left",
  },
  rowFooterButtons: {
    flex:1,
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
})




{/*
  // later in je code
await updateProfile(auth.currentUser!, { photoURL: "https://..." });
await auth.currentUser?.reload();
console.log(auth.currentUser?.photoURL);
  
  */}

{/*
  
  import { getAuth, updateProfile } from "firebase/auth";

const auth = getAuth();
const currentUser = auth.currentUser;

if (currentUser) {
  try {
    await updateProfile(currentUser, {
      photoURL: userImage,
    });
  } catch (error) {
    setIsUpdateError(true);
    console.log(error);
  }
} else {
  console.log("Geen gebruiker ingelogd");
}


  
*/}



{/*
  
  
  import { getAuth, onAuthStateChanged, updateProfile } from "firebase/auth";

const auth = getAuth();

onAuthStateChanged(auth, async (user) => {
  if (user) {
    try {
      await updateProfile(user, {
        photoURL: userImage,
      });
    } catch (error) {
      setIsUpdateError(true);
      console.log(error);
    }
  }
});

  
  
  
  */}