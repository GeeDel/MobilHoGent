import React,  { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NavigationContainer } from "@react-navigation/native";
import DishesStackNavigator from "./src/navigation/DishesStackNavigator";
import { SafeAreaProvider  } from 'react-native-safe-area-context';
import {  View, ActivityIndicator} from 'react-native';


import { persistor, store } from "./src/store/index";
import { PersistGate } from "redux-persist/integration/react";
import { KeyboardProvider } from "react-native-keyboard-controller";

import AuthStackNavigator from "./src/navigation/AuthStackNavigator";

import * as SplashScreen from "expo-splash-screen";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "./src/config/firebase";

import { useFonts } from "expo-font";

const queryClient = new QueryClient();

export default function App() {

  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [fontLoaded, fontError] = useFonts({
   // Bitcount: require("./assets/fonts/Bitcount.ttf"),
     AppFont: require("./assets/fonts/MouldyCheeseRegular-WyMWG.ttf")
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthLoading(false);
  });

    return () => unsubscribe();  // hier veranderd er stond unsubscribe
  }, []);

//  if (isAuthLoading ) {
//        // hier stond return null;
//          <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//            <ActivityIndicator size="large" />
//          </View>
//  }

// SplashScreen.preventAutoHideAsync();

 useEffect(() => {
      if (!isAuthLoading && fontLoaded) {
            SplashScreen.hideAsync();
      }
}, [isAuthLoading, fontLoaded]);

if (isAuthLoading && !fontLoaded) {
    return null;
  }


 return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <KeyboardProvider>
          <QueryClientProvider client={queryClient}>
            <NavigationContainer>
              <SafeAreaProvider>
                {user !== null ? (
                  <DishesStackNavigator /> 
                ) : (
                  <AuthStackNavigator />
                )}
              </SafeAreaProvider>         
            </NavigationContainer>
        </QueryClientProvider>
      </KeyboardProvider>
      </PersistGate>
    </Provider>
  );
}
