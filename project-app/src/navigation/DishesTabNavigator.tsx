import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AntDesign from '@expo/vector-icons/AntDesign';
import { DishesTabParamsList, DishesStackNavProps } from './navigationTypes';
import DishesDrawerNavigator from './DishesDrawerNavigator';
import TempOrdersScreen from '../screens/TempOrdersScreen';
import StockListScreen from '../screens/StrockListScreen';
import DishesListScreen from '../screens/DishesListScreen';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const DishesTab = createBottomTabNavigator<DishesTabParamsList>();


const DishesTabNavigator = () => {
  return (
    <DishesTab.Navigator
      screenOptions={({navigation}) => ({
        headerStyle: {
          backgroundColor: "#ffa500",
        },
        headerTitleStyle:{
            fontFamily: "AppFont"
        },
        headerTintColor: "white",
        tabBarStyle: {
          backgroundColor: "#ffa500",

        },
        tabBarLabelStyle:{
          fontFamily: "AppFont",
          fontSize: 16,
        },
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "#F7CC8B",
        headerShown:true,

      })}>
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
      component={TempOrdersScreen}
      options={() =>({
        title: "Te bestellen",
        headerShown: true,
        tabBarIcon: ({ color, size }) => {
          return (
            <MaterialCommunityIcons name="book-open" size={size} color={color} />
          );
        },
      })}
    />
    <DishesTab.Screen
      name="voorraad"
      component={StockListScreen}
      options={() => ({
        title: "Voorraad",
        tabBarIcon: ({ color, size }) => {
          return (
            <AntDesign name="stock" size={size} color={color} />
          );
        },

      })}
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