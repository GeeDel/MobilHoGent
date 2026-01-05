import React, {useState} from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  
} from "react-native";
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView  } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native'; 
import { DishesStackNavProps } from '../navigation/navigationTypes';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import AppTextInput from '../components/AppTextInput';
import CameraModal from "../components/CameraModal";
import { AntDesign, Entypo } from "@expo/vector-icons";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { signOut, updateProfile , sendEmailVerification} from "firebase/auth";
import { auth } from "../config/firebase";
import { createLocalCopy, uploadWithProgress, deleteRemoteImage, deleteLocalFile } from '../services/imageService';
import { set } from "../store/quote/slice";


const loginValidationScherma = Yup.object().shape({
  name: Yup.string().min(2).required("Email is verplicht."),
  email: Yup.string().email("Geef een geldig emailadres").required("Email is verplicht."),
  password: Yup.string().min(8, "Minstens 8 karakters.")
      .matches(/(?=.*[a-z])(?=.*[A-Z])\w+/, "Jouw paswoord moet minstens een hoofletter en kleine letter hebben.")
      .required("Het paswoord is verplicht."),  
});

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
 
  //const register =  () => navigation.navigate("register");
  const [isUpdateError, setIsUpdateError] = useState(false);
  const [isEditMode, setIsEditMode]= useState(false);
  // state gebruiken bij cameramodal
  const [modalVisible, setModalVisible] = useState(false);
  const [pictureUri, setPictureUri] = useState(currentUser?.photoURL);
  const [camType, setCamType] = useState("front");
    //"https://cdn-icons-png.flaticon.com/512/51/51256.png");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [handleProcessing, setHandleProcessing ] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  
  interface formikValues{
    displayName: string | null |undefined;
    email: string | null | undefined;
    imageUri: string | null| undefined; 
  };


  const handleUpdate = async (values: formikValues) => {
      // kopie wordt gemaakt in uploadedwithprogress
    setHandleProcessing(true);
    try {
      let uploadedUrl = currentUser?.photoURL || "";
      if(pictureUri && pictureUri !== currentUser?.photoURL)
      {
        const localUri = await createLocalCopy(pictureUri);

        uploadedUrl = await uploadWithProgress(
          localUri,
          "users",
          (progress) => {
            setUploadProgress(progress);
            console.log(`Upload progress: ${progress}%`);
          }
        );
        deleteLocalFile(localUri);
        await deleteRemoteImage(currentUser?.photoURL!);
      
      }
      if(currentUser)
      {
                // controle van emailadres
        if(currentUser.emailVerified === false || values.email !== currentUser.email)
        {
          console.log("Email verificatie vereist voor: ", values.email );
        await sendEmailVerification(auth.currentUser!,
          {
            url: "https://project-app-b5bd8.web.app",
            handleCodeInApp: false,
          }
        );
          setVerificationSent(true);
          setIsEditMode(false);
        return
        }
        const updatedUser = {
          displayName: values.displayName, 
          email: values.email,
          photoURL: uploadedUrl,
          emailVerified: true,
        };
        await updateProfile(currentUser, updatedUser );
        await currentUser.reload();
        setIsEditMode(false);
      }
    } catch (error : typeof Error | any) {
        setIsUpdateError(true);
        console.log(error.message);
    } finally {
        setHandleProcessing(false);
        setUploadProgress(0);
    }
  };


  const { handleChange, handleSubmit, handleBlur, values, errors, touched } = useFormik({
      validationSchema: loginValidationScherma,
      initialValues: { email: currentUser?.email, displayName: currentUser?.displayName, imageUri: pictureUri},
      onSubmit:  (values) =>  {   },
    });


    return (
        <SafeAreaView style={{flex:1, backgroundColor:"white"}}>
        { handleProcessing && (
            <View style={{position: "absolute", top: "40%", left: 0, right: 0, zIndex: 1, backgroundColor: "rgba(255, 255, 255, 0.8)", padding: 20, borderRadius: 10}}>
              <ActivityIndicator size="large" color="#ffa500"/>
            </View>
        )}
        <KeyboardAwareScrollView 
        // verticaal en horizontaal centreren moet in contentContainerClassName
        contentContainerStyle = {styles.container}
        bottomOffset={150}
        > 


            <View style={styles.row}>
              <Image
                  source= {{uri:pictureUri || null || undefined}}
                  style= {styles.dishImg}
              />

            </View>
            <View style={{width: '80%', backgroundColor: 'white', borderRadius: 8, marginBottom: 8}}>
              <View style={{width: `${uploadProgress}%`, height: 8, backgroundColor: '#ffa500', borderRadius: 8}} />
            </View>
            <View style={styles.row}>

            { isEditMode && (
                <TouchableOpacity
                  onPress={() => setModalVisible(true)} 
                >
                  <Entypo name="camera" size={32} color={"#ffa500"} />
                  <Text style={styles.text}>
                    Tik op de de camera om foto te maken.
                  </Text>     
                </TouchableOpacity>
              )}
           {/* Modal voor camera toevoegen */}
            <CameraModal
              visible={modalVisible}
              onClose={() => setModalVisible(false)}
              camType={camType}
              onConfirm={ (takenPicture) => {setPictureUri(takenPicture)}}
            />               

            </View>
            <View style={styles.row}>
              {
                isEditMode ? (
                <AppTextInput
                    icon={(color) => <MaterialCommunityIcons name="rename"size={18} color={color}/>}
                    placeholder={currentUser?.displayName ?? "Naam"}
                    value={values.displayName ?? ""}

                    onChangeText={handleChange("displayName")}
                    onBlur={handleBlur("displayName")}
                    keyboardType="default"
                    error={errors.displayName}
                    touched={touched.displayName}
                    returnKeyType="next"
                    submitBehavior='submit'
                    onSubmitEditing={() => handleSubmit()}
                />
                ):(
                  <Text style={styles.text}>Gebruiker: {values.displayName}</Text>
                )
              }

            </View>
            <View style={styles.row}>
              { isEditMode? (
                <AppTextInput
                  icon={(color) => <Entypo name="email"size={18} color={color}/>}
                  placeholder={currentUser?.email ?? "Emailadres"}
                  value={values.email ?? ""}
                  onChangeText={handleChange("email")}
                  onBlur={handleBlur("email")}
                  keyboardType="email-address"
                  error={errors.email}
                  touched={touched.email}
                  submitBehavior='submit'
                  onSubmitEditing={() => handleSubmit()}
                /> 
              ) : (
                  <Text style={styles.text}>E-mail  : {values.email}</Text>

              )}
            </View>
            <View style={styles.row}>
                <Text style={styles.text}> Email geverifieerd: {currentUser?.emailVerified ? "Ja" : "Nee" }</Text>
            </View>
            { verificationSent &&  (
              <View style={styles.errorTextContainer}>
                <Text>Verificatie email verzonden. Controleer eerst je inbox en bevestig.</Text>
                <TouchableOpacity 
                  onPress={() => setVerificationSent(false)} 
                  style= {styles.touchable}
                >
                  <Text style={styles.text}>Sluit</Text>
                    {/* <AntDesign name="close-square" size={24} color="white" style={{position:"absolute", right:5, top:5}} /> */}
                </TouchableOpacity>
              </View>
            )}
            { isUpdateError &&  (
              <View style={styles.errorTextContainer} >
                <Text style={styles.errorText}>Fout bij het aanmaken.</Text>
              </View>   ) 
            }
            <View style={styles.editRow}>
            { isEditMode ? (
              <View style={styles.row}>
                <TouchableOpacity
                  style={[styles.circleButton, styles.saveButton]}
                  onPress={() => {
                      setIsEditMode(false);
                    handleUpdate(values);
                    }
                  }
                >
                <MaterialCommunityIcons 
                  name="content-save-all-outline" 
                  size={45} 
                  color="white" 
                />
              </TouchableOpacity> 
              <TouchableOpacity 
                style={[styles.circleButton, styles.cancelButton]}
                onPress={() =>setIsEditMode(false)}
              >
                <MaterialIcons 
                  name="cancel" 
                  size={26} 
                  color="white" 
                />
          </TouchableOpacity>
            </View>
              
            )
            :( 
                <TouchableOpacity
                        style={[styles.circleButton, styles.saveButton]}
                        onPress={() => { setIsEditMode(true)  }}   
                >
                    <FontAwesome6 name="pen" size={24} color="white" />
                </TouchableOpacity>
            )
            }


            </View>
            <TouchableOpacity
                style={styles.row}
                onPress={() =>
                    { handleLogout() }
                }
               >
              <MaterialCommunityIcons
                    name="logout"
                    size={24}
                    color="#ffa500"
                    style={{ marginRight: 15 }}
              />
              <Text style={styles.text}>Afmelden</Text>
            </TouchableOpacity>
        </KeyboardAwareScrollView>
        <View style={styles.footer}>

            <TouchableOpacity
                style={[styles.circleButton,{backgroundColor:"#ffa500"}]}
                onPress={() => navigation.navigate("register") }
            >
              <Entypo name="add-user" size={24} color="white" />
             </TouchableOpacity>
        </View>
        <StatusBar style="auto" />
        </SafeAreaView>
    )
}


export default UserProfileScreen;

const styles = StyleSheet.create({
container: {
    backgroundColor: "white",
    justifyContent: "flex-start",
    alignItems:"flex-start",

},
subTitle: {
    fontFamily: "Appfont",
    fontSize: 18,
    color: "#ffa500",
    marginVertical: 10,
},
dishImg: {
    height: 100,
    width: 100,
    borderRadius: 30,
    color: "#ffa500",
    marginRight:10,
},
text:{
      fontFamily: "Appfont",
      fontSize:14,
      color: "#ffa500",
      flexDirection: "row",
      justifyContent: "flex-start",
      marginLeft:10
  },
  errorTextContainer: {
    fontFamily: "Appfont",
    flexDirection: "row",
    alignItems: "center",
    height : 50,
  },
  errorText: {
    fontFamily: "Appfont",
    color: "red",
    marginTop: 4,
    fontSize: 12,
    textAlign: "left",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
  },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    flex:1
  },
scrollContent: {
  paddingTop: 20,
  paddingBottom: 200,    // voorkomt dat laatste rij onder knoppen verdwijnt
  backgroundColor: "white",
},

row: {
  flexDirection: "row",
  alignItems: "center",
  marginHorizontal: 20,
  marginVertical: 10,
  gap:4,
},
editRow: {
  flexDirection: "row",
  alignItems: "center",
  marginHorizontal: 20,
  marginVertical: 10,
},


footer: {
  flexDirection: "row",
  justifyContent: "flex-start",
  padding: 20,
  backgroundColor: "white",
},
editButton: {
    // position: "absolute",
    // right: 20,
    backgroundColor: "green",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignContent: "center",
    margin:10,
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

saveButton: {
  backgroundColor: '#4CAF50',
},

cancelButton: {
  backgroundColor: '#F44336',
},

});