import React, {useRef , useState, useEffect} from 'react';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from "@react-navigation/native";
import { useProductsQuery } from '../api/data';
import { useStockWithDetails } from '../api/data';
import {
  addDoc,
  collection,
} from "firebase/firestore";
import { db } from "../config/firebase";
import { StyleSheet, Text, View,Image,  TextInput, ActivityIndicator, TouchableOpacity, TouchableOpacityProps, Button } from 'react-native';
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import AppTextInput from '../components/AppTextInput';
import * as ImagePicker from 'expo-image-picker';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import {Product} from "../api/dataTypes";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';
// voor upload
import { uploadWithProgress, createLocalCopy } from '../services/imageService';


const loginValidationScherma = Yup.object().shape({
  productNaam: Yup.string().required("Het product moet een naam hebben."),
  productCategorie: Yup.string().required("De categorie moet een naam hebben."),
  eenheid: Yup.string().required("Het product moet een eenheid hebben."),
  imageUri:  Yup.string().required("Afbeelding is verplicht"),
  })



const ProductsAddScreen = () => {

  const { stock: StockDetail, isLoading } = useStockWithDetails();
  const { data: producten, isLoading: productIsLoading } = useProductsQuery();
  const navigation =
            useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();

  const categorieNaamRef = useRef<TextInput>(null);
  const eenheidsRef = useRef<TextInput>(null);
  const productImage = require("../../assets/images/product-placeholder.png");

  const [editedImage, setEditedImage] = useState(productImage);
  const [editedImageUri, setEditedImageUri] = useState("");
  const [ serverError, setServerError] = useState<boolean>(false);
  const [ savedToServer, setSavedToServer ] = useState(false);
  // voor bij aflsuiten
  const [seconds, setSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  // voor upload
  const [imageUrl, setImageUrl] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
 

  if (isLoading || productIsLoading ) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Producten laden...</Text>
      </View>
    );
  };

  useEffect(() => {
  const interval = setInterval(() => {
    setSeconds(prev => prev + 1);
  }, 200);

  return () => clearInterval(interval);
}, []);



    const pickImage = async () => {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: "images",});    // ImagePicker.MediaTypeOptions.Images }
      if (!result.canceled) {
        setEditedImage(result.assets[0]);
        setEditedImageUri(result.assets[0].uri);
        setFieldValue("imageUri", result.assets[0].uri);

      }
   };
  interface FormikValues {
    productNaam: string,
    eenheid: string,
    productCategorie: string,
    imageUri: string,
  };

  const generateNextAvailableId = ()=> {
    const ids = producten?.map(p => p.id).sort((a, b) => a - b);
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

const startUpload = async (fileUri :string, folderName: string, onProgress: (progress: number) => void  ) => {
      setIsUploading(true);
      setUploadProgress(0);
      
      try {
  //      const copiedUri = await createLocalCopy(values.imageUri);
        // DIRECTE FUNCTIE AANROEP
        const url = await uploadWithProgress(
          values.imageUri,
          "products",
          (p) => setUploadProgress(p),
        );
                setEditedImageUri(url);

        return url;
        
      } catch (error) {
        console.log('Kopie of upload mislukt: ' + error); 
        throw new Error("Upload mislukt");       
        setServerError(true);
      } finally {
        setIsUploading(false);
        console.log("editedImageUri in finally na upload", editedImageUri); 
      }
    };
const handleAdd= async (values: FormikValues) => {
console.log("handleAdd gestart met editedImageUri:", values.imageUri);
  try{
      // 
      const uploadedUrl = await uploadWithProgress(
          values.imageUri,
          "products",
          (p) => setUploadProgress(p),
        );
      const newProduct : Partial<Product> = {
        id: generateNextAvailableId(),
        name: values.productNaam,
        image: uploadedUrl,
        path: `${values.productCategorie}/${values.productNaam}`,
        unit: values.eenheid,
        category: values.productCategorie,
        // geen docId meegeven
    };
          console.log("imageUrl bij start van de update", imageUrl);
console.log("newProduct in try bij handleAdd", newProduct);
      const collectionRef = collection(db, "products");
      const awaitedProduct = await addDoc(collectionRef, newProduct);
      setTimerRunning(true); 
      setEditedImage(null);
      setEditedImageUri("");
      setSavedToServer(true);
      setServerError(false);
      navigation.replace("productsList");
  } catch (error) {
      console.log(error);
      setServerError(true);
  }
  };

  const { handleChange, handleSubmit, handleBlur, values, errors, touched , setFieldValue} = useFormik({
    validationSchema: loginValidationScherma,
    initialValues: { productNaam: "",
                          productCategorie:"" , eenheid: "" , imageUri:""   },
    onSubmit: (values) => { handleAdd(values) }  
  });

  return (
        // verticaal en horizontaal centreren moet in contentContainerClassName

        <KeyboardAwareScrollView 
          contentContainerStyle = {styles.container}
          bottomOffset={150}
        >
            { (serverError) && (
              <TouchableOpacity style={styles.errorTextContainer}
                onPress={() => setServerError(false)} 
              >
                  <Text>Serverfout</Text>
                <AntDesign name="close" size={24} color="white" style={{position:"absolute", right:5, top:5}} />
              </TouchableOpacity>
            )
            }
            { (savedToServer) && (
              <View style={styles.savedToSeverTextContainer}>
                  <Text style={styles.buttonText}>De gegevens werden opgeslagen</Text>
              </View>
            )
            }
            <Text style={styles.title}>Nieuw product toevoegen.</Text>
            <View style={styles.inputContainer}>
            <AppTextInput
              icon={(color) => <AntDesign name="product"size={18} color={color}/>}
              placeholder="Geef naam van het product"
              value={values.productNaam}
              onSubmitEditing={() => {
                  handleSubmit();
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
                  handleSubmit();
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
              onSubmitEditing={ () => handleSubmit()}
              onChangeText={handleChange("eenheid")}
              onBlur={handleBlur("eenheid")}
              error={errors.eenheid}
              touched={touched.eenheid}
              returnKeyType="next"
            />
            <Image style={styles.dishImg}  source={editedImage}  />
            <TouchableOpacity style={[styles.circleButton, {padding: 0, marginTop: -40, alignSelf:"flex-end"}]} onPress={pickImage}>
              <MaterialIcons name="change-circle" size={36} color="green" /> 
           </TouchableOpacity>
            {errors.imageUri && touched.imageUri && (
              <Text style={styles.errorText}>{errors.imageUri}</Text>
            )}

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
  dishImg: {
    width: "100%",
    height: 120,
    borderRadius: 15,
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
    marginTop:10,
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
    marginBottom: 10,
    width:"100%",
  },
  errorText: {
    fontFamily: "AppFont",
    color: "red",
    marginTop: 4,
    fontSize: 12,
    textAlign: "left",
    width: "90%",
  },
  savedToSeverTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
    backgroundColor:"#cce8b2",
    marginBottom: 10,
    width:"100%",
  },

})