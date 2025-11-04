import { StyleSheet, Text, View , TouchableOpacity} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from "@react-navigation/native";
import { DishesStackNavProps } from '../navigation/navigationTypes';
import React from 'react'

const loginScreen = () => {

      const navigation =
    useNavigation<DishesStackNavProps<"home">["navigation"]>();
  return (
    <View style={styles.container}>
      <Text>Welkom</Text>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate("dishesList");
        }}
      >
          <Text>
            Aanmelden
          </Text>

      </TouchableOpacity>

            <StatusBar style="auto" />
    </View>
  )
}

export default loginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // flexDirection: "row",
    backgroundColor: "white",
    // justifyContent: "center",
    // alignItems: "center",
    color: "blue",
  },
});