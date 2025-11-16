import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AntDesign from '@expo/vector-icons/AntDesign';
import { DishesTabParamsList } from './navigationTypes';
import DishesDrawerNavigator from './DishesDrawerNavigator';
import IngredientenScreen from '../screens/IngredientenScreen';
import StockScreen from '../screens/StrockScreen';
import DishesListScreen from '../screens/DishesListScreen';

const DishesTab = createBottomTabNavigator<DishesTabParamsList>();

const DishesTabNavigator = () => {
  return (
    <DishesTab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#ffa500",
        },
        headerTintColor: "white",
        tabBarStyle: {
          backgroundColor: "#ffa500",
        },
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "#F7CC8B",
        headerShown:true,
      }}>
        <DishesTab.Screen
        name="gerechten"
        component={DishesListScreen}
    options={{
      title: "Gerechten",
      tabBarIcon: ({ color, size }) => (
        <MaterialCommunityIcons name="food" color={color} size={size} />
      ),
    }}
  />

      <DishesTab.Screen
        name="ingredientenList"
        component={IngredientenScreen}
        options={{
          title: "Ingrediënten",
          headerShown: true,
          tabBarIcon: ({ color, size }) => {
            return (
              
              <MaterialCommunityIcons name="home" color={color} size={size} />
            );
          },
        }}
      />
      <DishesTab.Screen
        name="voorraad"
        component={StockScreen}
        options={{
          title: "Voorraad",
          tabBarIcon: ({ color, size }) => {
            return (
              <MaterialCommunityIcons
                name="map-marker"
                color={color}
                size={size}
              />
            );
          },
        }}
      />
      <DishesTab.Screen
        name="settingsDrawer"
        component={DishesDrawerNavigator}
        options={{
          title: "Meer",
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            return (
              <AntDesign name="more" size={size} color={color} />
            );
          },
        }}
      />
    </DishesTab.Navigator>
  )
}

export default DishesTabNavigator;

const styles = StyleSheet.create({});