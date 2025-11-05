import { Text, View } from 'react-native'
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
                <View className="h-36 bg-blue-600 flex justify-end items-center p-6">
                  <Text className="text-2xl font-black text-white">
                    {options.title}
                  </Text>
                </View>
              ),
              headerStyle: {
                backgroundColor: "#1d40be",
              },
              headerTintColor: "white",
            }}>
            <DishesStack.Screen
              name="Login"
              component={LoginScreen}
              options={{
                title: "Onze firma",
              }}
            />
            <DishesStack.Screen name="dishesTab" component={DishesTabNavigator} />
            
          </DishesStack.Navigator>

  );
};

export default DishesStackNavigator

