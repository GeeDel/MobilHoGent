import { StyleSheet, Text, View, ActivityIndicator, Image, Button } from 'react-native';
import React, {useState, useEffect, useRef} from 'react';

import {
  CameraCapturedPicture,
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import { useIsFocused } from "@react-navigation/native";

const CameraComponent = () => {

  const [isCameraReady, setIsCameraReady] = useState(false);
  const [picture, setPicture] = useState<CameraCapturedPicture>();

  const [status, requestPermission] = useCameraPermissions();
  
  const isFocus = useIsFocused();

  useEffect(() => {
    if (status?.canAskAgain) {
      requestPermission();
    }
  }, [status?.canAskAgain]);

  const cameraRef = useRef<CameraView>(null);

  if (picture) {
    console.log("Er is een foto", picture)
    return (
      <View style={styles.itemContainer}>
        <Image style={styles.itemImg} source={{ uri: picture.uri }} />
      </View>
    );
  }

  return (
    <View>
      {isFocus && (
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
          <Button
            title="Foto nemen"
            onPress={async () => {
              if (isCameraReady) {
                try {
                  const pic = await cameraRef.current?.takePictureAsync();
                  setPicture(pic);
                  console.log(pic);
                } catch (error) {
                  console.log(error);
                }
              }
            }}
          />
        </>
      )}
    </View>
  )
}

export default CameraComponent

const styles = StyleSheet.create({
  itemContainer:{
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#ffa500',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    //width: "100%",
    marginBottom: 16,
    padding: 16,
  },
  itemImg: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },
  title: {
    fontSize: 25,
    color: "#ffa500",
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },

})