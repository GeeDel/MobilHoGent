import { StyleSheet, Text, View , TouchableOpacity} from 'react-native';
import { SafeAreaView  } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';


import React from 'react';
import Slider from "@react-native-community/slider";
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { set } from '../store/quote/slice';

// Functie voor aanpassing van de houdbaarheidsdatum in de stock
const getFutureDate = (daysFromNow: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0]; // YYYY-MM-DD format
};

// Code in comments laten staan
// Vooraf manueel verwijderen van de collections in Firestore
// verwijderen via code wordt afgeraden en kan duur zijn
// const seedData = async (dishes: any, products:any, stock: any) => {

//   console.log(dishes);
//   console.log(stock);

//   try {
//         // dishes
//         if (dishes){
//         for (const dish of dishes) {
//           await addDoc(collection(db, "dishes"), dish);
//         }
//         }

//         products
//          if(products)
//         {
//         for (const product of products) {
//           await addDoc(collection(db, "products"), product);
//         }
//       }
//         console.log("Mockdata toegevoegd!");
//       } catch (err) {
//         console.error("Error seeding data", err);
//       }
// };

//         // stock
//         if(stock)
//         {
//         for (const stockItem of stock) {
//           await addDoc(collection(db, "stock"), stockItem);
//         }
//       }
//         console.log("Mockdata toegevoegd!");
//       } catch (err) {
//         console.error("Error seeding data", err);
//       }
// };
//

const SettingsScreen = () => {

  const dispatch = useAppDispatch();
  const minQuote = useAppSelector<number>((storeState) => storeState.minQuote.value);
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.itemContainer}>
        <Text style={styles.text}>Stel waarschuwing in: geef het minimum aantal gerechten in:</Text>
        <Text style={styles.text}>Nu: {minQuote}</Text>
        <Slider
          value={minQuote}
          // onValueChange={(minQuote) => {
          //   dispatch(set(minQuote))
          // }}
          onSlidingComplete={(minQuote) => { dispatch(set(minQuote))}}
          minimumValue={5}
          maximumValue={25}
          step={2}
        />
      </View>
      <View style={styles.itemContainer}>
        <TouchableOpacity
          style={styles.touchable}
          // onPress=  {() => seedData(dishes, stock)}
         >
          <Text style={styles.buttonText} >Reset data</Text>
        </TouchableOpacity>        
      </View>
      <View style={styles.itemContainer}>
        <TouchableOpacity
           style={styles.touchable}
          // onPress=  {() => seedData(dishes, stock)}
         >
          <Text style={styles.buttonText} >Stock: set datum</Text>
        </TouchableOpacity>        
      </View>
      <StatusBar style="auto" />

     </SafeAreaView>
  )
}

export default SettingsScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
  },
  itemContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#4CAF50', // Groen voor voorraad
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 16,
    padding: 16,
    justifyContent:"flex-start",
  },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    width: 225,
  },
  text:{
    fontFamily: "AppFont",
    fontSize: 14,
  },
  buttonText:{
    fontFamily: "AppFont",
    color: "white",
    fontSize: 20
  }

})
