import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import { DishesTabParamsList } from './navigationTypes';
import DishesDrawerNavigator from './DishesDrawerNavigator';

import StockScreen from '../screens/StrockScreen';
import tempOrdersScreen from '../screens/TempOrdersScreen';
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
      name="tempOrders"
      component={tempOrdersScreen}
      options={{
        title: "Aanvullen",
        tabBarIcon: ({ color, size }) => {
          return (
            <Feather name="book-open" size={size} color={color} />
          );
        },
      }}
    />
    <DishesTab.Screen
      name="voorraad"
      component={StockScreen}
      options={{
        title: "Voorraad",
        headerShown: true,
        tabBarIcon: ({ color, size }) => {
          return (
            <AntDesign name="stock" size={size} color={color} />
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