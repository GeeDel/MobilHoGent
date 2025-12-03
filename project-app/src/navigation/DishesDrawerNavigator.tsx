import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createDrawerNavigator } from "@react-navigation/drawer";
import { DishesDrawerParamsList } from "../navigation/navigationTypes";
import AboutScreen from '../screens/AboutScreen';
import UserProfileScreen from '../screens/UserProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LogOutScreen from '../screens/LogOutScreen';
import ProductsListScreen from '../screens/ProductsListScreen';
import ProductsAddScreen from '../screens/ProductsAddScreen';
import CameraScreen from '../screens/CameraScreen';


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
          backgroundColor: "#f5ecde",
        },
        drawerActiveBackgroundColor: "#ffa500",
        drawerActiveTintColor: "white",
        // headerShown is best ingesteld per aparte drawercomponent
        }}
    >
      <MyDrawer.Screen
        name= "about"
        options={{
          title: "Over ons",
          headerShown: true,
        }}
        component={AboutScreen}>
      </MyDrawer.Screen>
        <MyDrawer.Screen
        name= "settings"
        options={{
          title: "Instellingen",
          headerShown: true,
        }}
        component={SettingsScreen}>
      </MyDrawer.Screen>
      <MyDrawer.Screen
        name= "productsList"
        options={{
          title: "Producten",
          headerShown: true,
        }}
        component={ProductsListScreen}>
      </MyDrawer.Screen>
      <MyDrawer.Screen
        name= "profile"
        options={{
          title: "Gebruiker",
          headerShown: true,
        }}
        component={UserProfileScreen}>
      </MyDrawer.Screen>
      {/* <MyDrawer.Screen
        name= "camera"
        options={{
          title: "Camera",
          headerShown: false,
        }}
        component={CameraScreen}>
      </MyDrawer.Screen> */}
      <MyDrawer.Screen
        name= "logout"
        options={{
          title: "Afmelden"
        }}
        component={LogOutScreen}>
      </MyDrawer.Screen>

      {/* <MyDrawer.Screen name= "productAdd" component={ProductsAddScreen} />
      <MyDrawer.Screen name= "camera" component={CameraScreen} /> */}

    </ MyDrawer.Navigator>

  )
}

export default DishesDrawerNavigator

const styles = StyleSheet.create({})