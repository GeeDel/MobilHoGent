import React, { useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider  } from 'react-native-safe-area-context';

import { store } from "./src/store/index";
import DishesStackNavigator from "./src/navigation/DishesStackNavigator";

const queryClient = new QueryClient();

export default function App() {
  return (
    <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer>
            <SafeAreaProvider>
              <DishesStackNavigator />
            </SafeAreaProvider>         
          </NavigationContainer>
      </QueryClientProvider>
    </Provider>
  );
}
