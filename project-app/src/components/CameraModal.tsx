import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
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


type CameraModalProps = {
  visible: boolean;
  onClose: () => void;
  camType: string,
  onConfirm: (takenPicture: string) => void;
  
};

const CameraModal = ({visible, onClose,camType, onConfirm}: CameraModalProps) => {

   // const { params: { camType = "back", collectionString, docId,  from } } = useRoute<DishesStackNavProps<"camera">["route"]>();
    const [isCameraReady, setIsCameraReady] = useState(false);
    // via onConfirm naar met aanroepend scherm  
    const [cameraUri, setCameraUri] = useState("");

    const [status, requestPermission] = useCameraPermissions();
    const navigator = useNavigation();
    const isCameraFocus = useIsFocused();
    const [isModalVisible, setIsModalVisible] = useState(true);

    useEffect(() => {
    if (status?.canAskAgain) {
        requestPermission();
    }
    }, [status?.canAskAgain]);

    const cameraRef = useRef<CameraView>(null);
    return (
            <Modal
            animationType="fade"
            visible={visible}
            transparent
            >
            <View style={{ flex: 1 , justifyContent: "flex-end"}}>
            {isCameraFocus && (
                <>
                <CameraView
                    facing={camType as CameraType} 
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
                          const cameraUri = await createLocalCopy(pic?.uri);
                          onConfirm(cameraUri!);
                          if (!cameraUri){
                              return (
                              <Text>Er ging iets fout.</Text>
                              )
                          }
                       // setIsModalVisible(false);
                        onClose();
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
            </Modal>
    )
};

export default CameraModal;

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