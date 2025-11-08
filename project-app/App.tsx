import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import DishesStackNavigator from './src/navigation/DishesStackNavigator';
import "./global.css";

export default function App() {

  return (
    <NavigationContainer>
        <DishesStackNavigator />
        <StatusBar style="auto" />
    </NavigationContainer>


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
