import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  addDoc,
  collection,
  terminate,
} from "firebase/firestore";
import { db } from "../config/firebase";
import {useFormik} from 'formik';
import * as Yup from 'yup';
import * as ImagePicker from 'expo-image-picker';
import { StyleSheet, Text, View, TouchableOpacity, Modal, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {WebView} from "react-native-webview"
import { DishesStackNavProps } from '../navigation/navigationTypes';
import AppTextInput from "../components/AppTextInput";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { Dish } from '../api/dataTypes';
import * as Clipboard from "expo-clipboard";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import Foundation from '@expo/vector-icons/Foundation';
import { MaterialIcons } from '@expo/vector-icons';
import { createLocalCopy, uploadWithProgress, deleteRemoteImage, deleteLocalFile } from '../services/imageService';


const addValidationScherma = Yup.object().shape({
  name: Yup.string().min(2,"Minstens 2 karakters").required("Het gerecht moet een naam hebben."),
  imageUrl: Yup.string().required("Kies een afbeelding."),
});
  interface FormikValues {
    name: string,
    imageUrl: string,
  };
  

const DishAddScreen = () => {

  const navigation =
            useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();

  const [ serverError, setServerError] = useState<boolean>(false); 
  const [ newId, setNewId] = useState("");
  const [alertModal, setAlertModal] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [editedImageUri, setEditedImageUri] = useState<string | null>(null);


    const pickImage = async () => {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: "images",});    // ImagePicker.MediaTypeOptions.Images }
      if (!result.canceled) {
        setEditedImageUri(result.assets[0].uri);
        values.imageUrl = result.assets[0].uri;
        setFieldError("imageUrl", "");
      }
    };


  const [handleProcessing, setHandleProcessing ] = useState(false);
  

  const handleAdd= async (values: FormikValues) => {
    console.log("Dish toevoegen...", values);
      setHandleProcessing(true);
      if (!values.imageUrl) {
        setFieldError("imageUrl", "Kies een afbeelding.");
        setHandleProcessing(false);
        return;
      }
      const uploadedUrl = await uploadWithProgress(
        values.imageUrl,
        "dishes",
        (p) => setUploadProgress(p),
     );
    const newDish : Partial<Dish> = {
        name: values.name,
        image: uploadedUrl,
        isDeleted: false,
        path: `hoofdgerechten/${values.name}`,
        ingredients: [],

  };
   try{
      const collectionRef = collection(db, "dishes");
      const awaitedDish = await addDoc(collectionRef, newDish);
      setNewId(awaitedDish.id);
      setAlertModal(true);
      setHandleProcessing(false);
    } catch (error) {
      console.log(error);
      setServerError(true);
    }

  };

    const {  values, handleSubmit, handleBlur, handleChange, errors, touched, setFieldError } = useFormik<FormikValues>({
      validationSchema: addValidationScherma,
      initialValues: {name:"", imageUrl: ""},
      onSubmit: (values) => { handleAdd(values)}
    });

    return (
      <KeyboardAwareScrollView 
      // verticaal en horizontaal centreren moet in contentContainerClassName
        contentContainerStyle = {styles.container}
        bottomOffset={150}
      >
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
        <Text style={styles.title}>Nieuw gerecht toevoegen.</Text>
        <View style={styles.inputContainer}>
            <AppTextInput
              icon = { (color)  => <MaterialCommunityIcons name="rename" size={18} color={color}/>} 
              value={values.name}
              onChangeText={handleChange("name")}
              onBlur={handleBlur("name")}
              keyboardType="default"
              error={errors.name}
              touched={touched.name}
              returnKeyType="next"
              onSubmitEditing={() => handleSubmit()}
            />

          <Image style={styles.dishImg}  source={{ uri: editedImageUri || undefined }}  />

          <TouchableOpacity style={[styles.circleButton, {padding: 0, marginTop: -25, alignSelf:"flex-end"}]} onPress={pickImage}>
            <MaterialIcons name="change-circle" size={36} color="green" /> 
          </TouchableOpacity>
          <View style={{width: '100%', backgroundColor: 'white', borderRadius: 8, marginBottom: 8}}>
            <View style={{width: `${uploadProgress}%`, height: 8, backgroundColor: '#ffa500', borderRadius: 8}} />
          </View>
          { (touched.name && errors.imageUrl) && (
            <Text style={styles.errorText}>{errors.imageUrl}</Text>
          )}

        <TouchableOpacity
          onPress= {() =>handleSubmit()}
          style={styles.touchable} >
          <Text style={styles.buttonText}>Toevoegen</Text>
        </TouchableOpacity>

      </View>
      { alertModal && (

       <Modal
        animationType="fade"
        visible={alertModal}
        transparent
        >
          <View style={styles.modalContainer}>
            <View style={styles.alertContainer}>
              <Text style={styles.title}>{values.name}</Text>
              <Text style={styles.ownText}>Vul ingrediënten en hoeveelheden aan.</Text>
              <TouchableOpacity
                style={styles.touchable}
                onPress= { () => {
                  setAlertModal(false);
                  navigation.replace("dishDetail", {id : newId, isEditing:true});
                }}
              >
                  <Text style={styles.buttonText}>Verder</Text>
              </TouchableOpacity>
           </View>
          </View>

        </Modal>
      )}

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
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems:"center",
    
  },
  alertContainer:{
    width: "90%",
    backgroundColor: "#f5ecde",
    borderRadius: 12,
    padding: 20,
    shadowColor: '#f5ecde',
    shadowOffset: { width: 25, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 10,
    borderColor: "#ffa500",
    borderWidth: 2,
    borderBottomRightRadius: 2,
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

  dishImg: {
    width: "100%",
    height: 180,
    borderRadius: 15,
    borderColor: "#ffa500",
    borderWidth: 1,
  },
  circleButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  errorTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
    backgroundColor:"#FF8A8A",
    marginBottom: 10
  },
  fbAddedTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
    backgroundColor:"green",
    marginBottom: 10
  },
  confirmYes: { color: "white", fontWeight: "bold", fontSize: 22 },
  ownText: {
    fontFamily: "AppFont",
    fontSize: 16,
    marginBottom: 20,
    color: "#ffa500",
  },
  errorText: {
    fontFamily: "AppFont",
    color: "red",
    marginTop: 4,
    fontSize: 12,
    textAlign: "left",
    width: "90%",
  },

})