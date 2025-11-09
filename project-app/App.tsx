
import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import DishesStackNavigator from './src/navigation/DishesStackNavigator';
import "./global.css";
import { Provider, useDispatch } from "react-redux";
import { store } from "./src/store/index"
// geheugen variabele in reducer
import { mockDishes } from './api/dishes.mock';
import { setDishes } from './src/store/dishes/slice';


export default function App() {


const InnerApp = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setDishes(mockDishes));
  }, [dispatch]);

  return (
    <NavigationContainer>
      <InnerApp />
    </NavigationContainer>
  );
};



  return (
    <Provider store={store}>
      <NavigationContainer>
          <DishesStackNavigator />
          <StatusBar style="auto" />
      </NavigationContainer>
    </Provider>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageStyle: {
    width: '65%',
    height: '65%',
  }
});
