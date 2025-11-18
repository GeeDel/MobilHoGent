import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView  } from 'react-native-safe-area-context';
import { useNavigation } from "@react-navigation/native";
import { DishesStackNavProps } from '../navigation/navigationTypes';


const LogOutScreen = () => {
    const navigation =
            useNavigation<DishesStackNavProps<"Login">["navigation"]>();
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.touchable}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={styles.buttonText}>Afmelden</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default LogOutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#ffa500',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    width: "100%",
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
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