import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from "@react-navigation/native";
import { DishesStackNavProps } from '../navigation/navigationTypes';


const LogOutScreen = () => {
    const navigation =
            useNavigation<DishesStackNavProps<"Login">["navigation"]>();
  return (
    <View>
      <TouchableOpacity
        style={styles.touchable}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={styles.buttonText}>Afmelden</Text>
      </TouchableOpacity>
    </View>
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
    elevation: 3, // Android
    width: "100%",
    padding: 20,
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