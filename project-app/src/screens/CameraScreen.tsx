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
import { useIsFocused } from "@react-navigation/native";

const CameraScreen = () => {
 // const { params: {camType = "rear", from }} = useRoute<DishesStackNavProps><"camera">["route"]>();
 const { params: { cameType = "back", from } } = useRoute<DishesStackNavProps<"camera">["route"]>();


  const [isCameraReady, setIsCameraReady] = useState(false);
  const [picture, setPicture] = useState<CameraCapturedPicture>();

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

  if (picture) {
    return (
      <View className="flex-1">
        <Image className="flex-1" source={{ uri: picture.uri }} />
      </View>
    );
  }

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
                      setPicture(pic);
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