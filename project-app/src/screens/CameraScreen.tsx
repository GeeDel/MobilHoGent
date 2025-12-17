import { View, Text, Button, Image, StyleSheet, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";

import React, { useEffect, useRef, useState } from "react";
import { useNavigation , useRoute} from "@react-navigation/native";
import { DishesStackNavProps } from "../navigation/navigationTypes";
import {
  CameraCapturedPicture,
  CameraType,
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import {
  setDoc,
  collection,
  doc,
} from "firebase/firestore";
import { db } from "../config/firebase";
import { updateProfile } from "firebase/auth";
import { auth } from "../config/firebase";
import { useIsFocused } from "@react-navigation/native";
import { createLocalCopy } from "../services/imageService";

const CameraScreen = () => {
  const { params: { cameType = "back", collectionString, docId,  from } } = useRoute<DishesStackNavProps<"camera">["route"]>();
 
  const currentUser = auth.currentUser;
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [picture, setPicture] = useState<CameraCapturedPicture>();
  const [cacheUri, setCacheUri] = useState("");

  const [status, requestPermission] = useCameraPermissions();
  const navigator = useNavigation();
  const isCameraFocus = useIsFocused();
  const type = cameType;

  useEffect(() => {
    if (status?.canAskAgain) {
      requestPermission();
    }
  }, [status?.canAskAgain]);

  const cameraRef = useRef<CameraView>(null);

console.log("in camera met col", collectionString)

  const updateUserPicture = async (pictureUri:string) => {
    console.log("hier ben ik");
    if (!pictureUri  || !currentUser){
      alert("Geen foto om up te loaden");
      return;
    }
      try {
        await updateProfile(currentUser,  {
          photoURL: pictureUri
      } )
      } catch (error) {
        console.log(error);
      }
    }
    // voor product en gerecht
    const updateImage = async (pictureUri:string) =>{
        if (!pictureUri){
          alert("Geen foto om up te loaden");
          return;
        }
        const imageToUpdate = {
          image: pictureUri,
        }
        try {
          const collectionRef = doc(db, collectionString, docId!);
          await setDoc(collectionRef, imageToUpdate, {merge:true});
        } catch (error) {
            console.log(error);
        }
    };

  return (
    <View style={{ flex: 1 , justifyContent: "flex-end"}}>
      {isCameraFocus && (
        <>
          <CameraView
            facing={type as CameraType} 
            onCameraReady={() => {
              setIsCameraReady(true);
            }}
            ref={cameraRef}
            style={{ flex: 1, justifyContent: "flex-end",  alignItems:"center"}}
            barcodeScannerSettings={{
              barcodeTypes: ["ean13", "qr"],
            }}
            onBarcodeScanned={(result) => {
              console.log(result);
            }

            }>

          </CameraView>
            <TouchableOpacity
                onPress={async () => {
                  if (isCameraReady) {
                    try {
                      const pic = await cameraRef.current?.takePictureAsync();
                      const pictureUri = await createLocalCopy(pic?.uri);
                      setPicture(pic);
                      if (!pictureUri){
                        return (
                          <Text>Er ging iets fout.</Text>
                        )
                      }
              console.log("ik neem een fotot en een kopie",pictureUri);
                      collectionString == "user" ? updateUserPicture(pictureUri) : updateImage(pictureUri);
                      navigator.goBack();
                    } catch (error) {
                      console.log(error);
                    }
                  }
                }}
                style ={styles.outerClickContainer}
              >
              <View style={styles.innerClick}></View>

              </TouchableOpacity>
              
        </>
      )}
    <StatusBar style="auto" />
    </View>
  );
};

export default CameraScreen;

const styles = StyleSheet.create({

  outerClickContainer: {
    position: "absolute",
    bottom:40,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    borderColor: "#F7CC8B",
    borderWidth:5,
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  innerClick:{
    backgroundColor: "#F7CC8B",
    height: 40,
    width: 40,
    borderRadius: 20,
  }
});