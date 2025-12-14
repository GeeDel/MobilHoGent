import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createDrawerNavigator } from "@react-navigation/drawer";
import { DishesDrawerParamsList } from "../navigation/navigationTypes";
import AboutScreen from '../screens/AboutScreen';
import UserProfileScreen from '../screens/UserProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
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
          headerTitleStyle:{
                fontFamily: "AppFont",
          }
        }}
        component={AboutScreen}>
      </MyDrawer.Screen>
        <MyDrawer.Screen
        name= "settings"
        options={{
          title: "Instellingen",
          headerShown: true,
          headerTitleStyle:{
                fontFamily: "AppFont",
          }
        }}
        component={SettingsScreen}>
      </MyDrawer.Screen>
      <MyDrawer.Screen
        name= "productsList"
        options={{
          title: "Producten",
          headerShown: true,
          headerTitleStyle:{
                fontFamily: "AppFont",
          }
        }}
        component={ProductsListScreen}>
      </MyDrawer.Screen>
      <MyDrawer.Screen
        name= "profile"
        options={{
          title: "Gebruiker",
          headerShown: true,
          headerTitleStyle:{
                fontFamily: "AppFont",
          }
  
        }}
        component={UserProfileScreen}>
      </MyDrawer.Screen>


    </ MyDrawer.Navigator>

  )
}

export default DishesDrawerNavigator

const styles = StyleSheet.create({})