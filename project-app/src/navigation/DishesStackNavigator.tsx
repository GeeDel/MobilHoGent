import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from "@react-navigation/stack";
import { DishesStackParamsList } from "./navigationTypes"; // '../src/navigation/navigationTypes';
import LoginScreen from '../screens/LoginScreen';
import DishesListScreen from '../screens/DishesListScreen';
import DishesTabNavigator from './DishesTabNavigator';


const DishesStack = createStackNavigator<DishesStackParamsList>();


const DishesStackNavigator = () => {
  return (
        <DishesStack.Navigator
            screenOptions={{
              header: ({ options }) => (
              <View style={styles.foodContainer}>
                  <Text style={styles.title}>
                    {options.title}
                  </Text>
                </View>
              ),
              headerStyle: {
                backgroundColor: "white",
              },
              headerTintColor: "#ffa500",
            }}>
            <DishesStack.Screen
              name="Login"
              component={LoginScreen}
              options={{
                title: "Onze firma",
                headerTintColor: "#ffa500",
              }}
            />
            <DishesStack.Screen name="dishesTab" component={DishesTabNavigator} />
            
          </DishesStack.Navigator>

  );
};

export default DishesStackNavigator

const styles =  StyleSheet.create({
  foodContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3, // Android
    width: "100%",
    padding: 20,
  },
  foodImg: {
    width: '100%',
    height: 120,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  title: {
    fontSize: 20,
    color: '#333',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    padding: 3,
  },
  foodButtons: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    gap: 10,
    bottom: 5,
    right: 5,
  },
   center: { flex: 1, alignItems: "center", justifyContent: "center" },
});