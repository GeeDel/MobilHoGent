import { StyleSheet, Text, View , TouchableOpacity} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from "@react-navigation/native";
import { SafeAreaProvider, SafeAreaView  } from 'react-native-safe-area-context';
import { DishesStackNavProps } from '../navigation/navigationTypes';
import React from 'react'

const LoginScreen = () => {

  const navigation =
          useNavigation<DishesStackNavProps<"Login">["navigation"]>();
  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <Text style={styles.ownText}>Welkom</Text>

      <TouchableOpacity
        style={styles.touchable}
        onPress={() => navigation.replace("dishesTab")}
      >
        <Text style={styles.buttonText}>Aanmelden</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </SafeAreaView>
    </SafeAreaProvider>
  );
}


export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center", // verticaal centreren
    alignItems: "center",     // horizontaal centreren
  },
  ownText: {
    fontSize: 24,
    marginBottom: 20,
    color: "#ffa500",
  },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
  },
});


