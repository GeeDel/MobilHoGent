import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { AuthStackParamsList } from "./navigationTypes";
import LoginScreen from "../screens/LoginScreen";
//import RegisterScreen from "../screens/RegisterScreen";

const AuthStack = createStackNavigator<AuthStackParamsList>();

const AuthStackNavigator = () => {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="login" component={LoginScreen} />
    </AuthStack.Navigator>
  );
};

export default AuthStackNavigator;