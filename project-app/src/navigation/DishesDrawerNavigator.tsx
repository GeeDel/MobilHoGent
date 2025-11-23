import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createDrawerNavigator } from "@react-navigation/drawer";
import { DishesDrawerParamsList } from "../navigation/navigationTypes";
import AboutScreen from '../screens/AboutScreen';
import UserProfileScreen from '../screens/UserProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LogOutScreen from '../screens/LogOutScreen';
import ProductsListScreen from '../screens/ProductsListScreen';


const MyDrawer =  createDrawerNavigator<DishesDrawerParamsList>();

const DishesDrawerNavigator = () => {
  return (
    <MyDrawer.Navigator
        screenOptions={{
        headerStyle: {
          backgroundColor: "#ffa500",
        },
        headerTintColor: "#F7CC8B",
        drawerStyle: {
          backgroundColor: "#F7CC8B",
        },
        drawerActiveBackgroundColor: "#ffa500",
        drawerActiveTintColor: "white",
        headerShown: true,
        }}
    >
      <MyDrawer.Screen
        name= "about"
        options={{
          title: "Over ons"
        }}
        component={AboutScreen}>
      </MyDrawer.Screen>
        <MyDrawer.Screen
        name= "settings"
        options={{
          title: "Instellingen"
        }}
        component={SettingsScreen}>
      </MyDrawer.Screen>
      <MyDrawer.Screen
        name= "productsList"
        options={{
          title: "Producten"
        }}
        component={ProductsListScreen}>
      </MyDrawer.Screen>
      <MyDrawer.Screen
        name= "profile"
        options={{
          title: "Gebruiker"
        }}
        component={UserProfileScreen}>
      </MyDrawer.Screen>
      <MyDrawer.Screen
        name= "logout"
        options={{
          title: "Afmelden"
        }}
        component={LogOutScreen}>
      </MyDrawer.Screen>
    </ MyDrawer.Navigator>

  )
}

export default DishesDrawerNavigator

const styles = StyleSheet.create({})