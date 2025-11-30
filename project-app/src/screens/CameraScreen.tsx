{/*  
  
› Opening on iOS...
✔ Xcode must be fully installed before you can continue. If this message is still occurring after installing Xcode,
 you may need to finish the installation of the developer tools by running: `sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`.

  */}


import { View, Text, Button, Image, StyleSheet } from "react-native";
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
            style={{ flex: 1 }}
            barcodeScannerSettings={{
              barcodeTypes: ["ean13", "qr"],
            }}
            onBarcodeScanned={(result) => {
              console.log(result);
            }}
          />
          <View style={styles.cameraContainer}>
          <Button
            title="Foto nemen"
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
          />
          </View>
        </>
      )}
    </View>
  );
};

export default CameraScreen;

const styles = StyleSheet.create({
  dishContainer: {
    flex: 1,
    backgroundColor: "white",
    padding: 20,
  },
  cameraContainer: {
    position: "absolute",
    justifyContent: "center",
    // bottom: 20,
    // right: 20,
    backgroundColor: "white",
    borderColor: "#ffa500",
    borderWidth:25,
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
  },
});