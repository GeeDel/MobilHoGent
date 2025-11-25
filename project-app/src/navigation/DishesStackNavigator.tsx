import { StyleSheet, Text, View, Image} from 'react-native'
import React from 'react'
import { createStackNavigator } from "@react-navigation/stack";
import { useNavigation } from "@react-navigation/native";
import { useAppSelector, useAppDispatch } from "../hooks/reduxHooks";
import { DishesStackParamsList } from "./navigationTypes"; // '../src/navigation/navigationTypes';
import LoginScreen from '../screens/LoginScreen';
import DishesListScreen from '../screens/DishesListScreen';
import DishesTabNavigator from './DishesTabNavigator';
import DishDetailScreen from '../screens/DishDetailScreen';
import IngredientAddScreen from '../screens/IngredientAddScreen';
import StockAddScreen from '../screens/StockAddScreen';
import DishAddScreen from '../screens/DishAddScreen';
import ProductsListScreen from '../screens/ProductsListScreen';
import ProductsAddScreen from '../screens/ProductsAddScreen';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { add } from '../store/user/slice';


const DishesStack = createStackNavigator<DishesStackParamsList>();


// voorlopig
const dispatch = useAppDispatch;
const user = "Geert"//


const DishesStackNavigator = () => {
  const navigation = useNavigation();
  return (
        <DishesStack.Navigator
            screenOptions={{
              // header: ({ options }) => (
              // <View style={styles.foodContainer}>
              //     <Text style={styles.title}>
              //       {options.title}
              //     </Text>
              //   </View>
              // ),

            headerTitle: () => (
              <Image
                style={styles.logo}
                source={require("../../assets/Organisation/logo.png")}
                resizeMode="contain"
              />
            ),
            headerStyle: {
                backgroundColor: "white",
              },
              headerTintColor: "#fa9702",
              headerRight: () => (
                user ? (
                  <MaterialCommunityIcons
                    name="logout"
                    size={24}
                    color="#ffa500"
                    style={{ marginRight: 15 }}
                    onPress={() => navigation.navigate("login")}
                  />) : null
             ),
            }}>
            <DishesStack.Screen
              name="login"
              component={LoginScreen}

            />
            <DishesStack.Screen name="dishesTab" component={DishesTabNavigator} />
            <DishesStack.Screen name="dishDetail" component={DishDetailScreen} /> 
            <DishesStack.Screen name="dishAdd" component={DishAddScreen} /> 
            <DishesStack.Screen name="stockAdd" component={StockAddScreen} />
            <DishesStack.Screen name="ingredientAdd" component={IngredientAddScreen} />
            <DishesStack.Screen name="productsList" component={ProductsListScreen} />
            <DishesStack.Screen name= "tempOrders" component={StockAddScreen} />
            <DishesStack.Screen name= "productAdd" component={ProductsAddScreen} />


          </DishesStack.Navigator>

  );
};

export default DishesStackNavigator

const styles =  StyleSheet.create({
  foodContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3, // Android
    width: "100%",
    padding: 20,
  },
  logo:{
    width: 125,
    height:125
  },
  title: {
    fontSize: 20,
    color: '#ffa500',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    padding: 3,
  },
  foodButtons: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    gap: 10,
    bottom: 5,
    right: 5,
  },
   center: { flex: 1, alignItems: "center", justifyContent: "center" },
});