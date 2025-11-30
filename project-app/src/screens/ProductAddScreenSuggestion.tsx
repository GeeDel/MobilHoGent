import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Image, Button } from 'react-native';
import { Camera } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';

const CameraScreen = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState(null);
  const [camera, setCamera] = useState(null);
  const [type, setType] = useState(Camera.Constants.Type.back);
  const [photo, setPhoto] = useState(null);
  const [textInput, setTextInput] = useState("");

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const takePicture = async () => {
    if (camera) {
      const photoData = await camera.takePictureAsync();
      setPhoto(photoData.uri);
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.uri);
    }
  };

  const handleSubmit = () => {
    // Logic to handle the form submission
    console.log('Text Input:', textInput);
    console.log('Photo URI:', photo);
    // Optionally, navigate back or to another screen after submission
    navigation.goBack();
  };

  if (hasPermission === null) {
    return <Text>Vraag om permissie...</Text>;
  }
  if (hasPermission === false) {
    return <Text>Geen toegang tot camera!</Text>;
  }

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} type={type} ref={(ref) => setCamera(ref)}>
        <View style={styles.formContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Voer je tekst hier in"
            value={textInput}
            onChangeText={setTextInput}
          />
          
          <TouchableOpacity style={styles.capture} onPress={takePicture}>
            <Text style={styles.captureText}>Fot nemen</Text>
          </TouchableOpacity>

          {photo && (
            <View style={styles.photoContainer}>
              <Image source={{ uri: photo }} style={styles.photo} />
            </View>
          )}

          <Button title="Selecteer een foto" onPress={pickImage} />
          <Button title="Verstuur" onPress={handleSubmit} />
        </View>
      </Camera>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
  },
  formContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 20,
    width: '100%',
    paddingHorizontal: 20,
  },
  textInput: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    paddingLeft: 10,
  },
  capture: {
    backgroundColor: 'transparent',
    borderRadius: 5,
    padding: 15,
    borderWidth: 2,
    borderColor: '#fff',
    marginBottom: 20,
  },
  captureText: {
    color: '#fff',
    fontSize: 20,
  },
  photoContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  photo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
});

export default CameraScreen;
