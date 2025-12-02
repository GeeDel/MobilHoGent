{/*  
  
› Opening on iOS...
✔ Xcode must be fully installed before you can continue. If this message is still occurring after installing Xcode,
 you may need to finish the installation of the developer tools by running: `sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`.

  */}


import { View, Text, Button, Image, StyleSheet, TouchableOpacity } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { useNavigation } from "@react-navigation/native";

import {
  CameraCapturedPicture,
  
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import { useIsFocused } from "@react-navigation/native";

const CameraScreen = () => {
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [picture, setPicture] = useState<CameraCapturedPicture>();

  const [status, requestPermission] = useCameraPermissions();
  const navigator = useNavigation();

  const isCameraFocus = useIsFocused();

  useEffect(() => {
    if (status?.canAskAgain) {
      requestPermission();
    }
  }, [status?.canAskAgain]);

  const cameraRef = useRef<CameraView>(null);

  console.log("============================================================")
  console.log("isCameraReady", isCameraReady);
  console.log("isCameraFocused", isCameraFocus);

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
            }}>

            </CameraView>
            <TouchableOpacity
                onPress={async () => {
                  if (isCameraReady) {
                    try {
                      console.log("Neemt foto en uit camerapagina");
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