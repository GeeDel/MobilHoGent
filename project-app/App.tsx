import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TouchableOpacity} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import DishesListScreen from './src/screens/dishesListScreen';
import "./global.css";
import { DishesStackParamsList } from './src/navigation/navigationTypes';
import loginScreen from './src/screens/loginScreen';

const DishesStack = createStackNavigator<DishesStackParamsList>();

export default function App() {

  return (
    <NavigationContainer>
        <DishesStack.Navigator
            screenOptions={{
              // header: ({ options }) => (
              //   <View className="h-36 bg-sky-600 flex justify-end items-center p-6">
              //     <Text className="text-2xl font-black text-white">
              //       {options.title}
              //     </Text>
              //   </View>
              // ),
              headerStyle: {
                backgroundColor: "#1d40be",
              },
              headerTintColor: "white",
            }}>
            <DishesStack.Screen
              name="Login"
              component={loginScreen}
              options={{
                title: "Aanmelden",
              }}
            />
            <DishesStack.Screen name="dishesList" component={DishesListScreen} />
          </DishesStack.Navigator>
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
