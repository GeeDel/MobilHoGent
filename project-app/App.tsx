import React from "react";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NavigationContainer } from "@react-navigation/native";
import DishesStackNavigator from "./src/navigation/DishesStackNavigator";
import { SafeAreaProvider  } from 'react-native-safe-area-context';

import { persistor, store } from "./src/store/index";
import { PersistGate } from "redux-persist/integration/react";

const queryClient = new QueryClient();

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer>
            <SafeAreaProvider>
              <DishesStackNavigator />
            </SafeAreaProvider>         
          </NavigationContainer>
      </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}
