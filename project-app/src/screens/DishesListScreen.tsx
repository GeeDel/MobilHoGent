// import React, {useEffect} from 'react';
// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
// import { SafeAreaView  } from 'react-native-safe-area-context';

// import { useDishesQuery } from  "../api/data";
// import { useStockQuery } from '../api/data';
// import { useNavigation } from "@react-navigation/native";
// import { DishesStackNavProps } from '../navigation/navigationTypes';
// import { DishWithDetails, StockDetail } from '../api/dataTypes';


// const DishesListScreen = () => {

//   const { data: dishes =[], isLoading, isError } = useDishesQuery();
//   const { data: stock = [] } = useStockQuery();

//   const navigation = useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();

//   //useDishesQuery();
//   if (isLoading && !dishes) return <View style={styles.center}><ActivityIndicator /></View>;
//   if (isError && !dishes) return <View style={styles.center}><Text>Fout bij ophalen</Text></View>;
//   // render element met stockInfo

//   const renderStockInfo = (ingredientId: number) => {
//     const stockItems: StockDetail[] = stock.filter(st => st.productId === ingredientId);
//     console.log("Stock items for ingredient", ingredientId, stockItems);
//     if (stockItems.length === 0) {
//       return <Text style={styles.stockInfo}>Geen stockinformatie beschikbaar</Text>;
//     }

//     return stockItems.map((item, index) => (
//       <Text key={index} style={styles.stockInfo}>
//         Locatie:  Hoeveelheid: {item.quantity} {item.unit}
//       </Text>
//     ));
//   }

//   return (


//     <SafeAreaView style={styles.dishContainer}>
//       <FlatList
//         data={dishes}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem= { ({item}) => (
//           <TouchableOpacity 
//           style={styles.itemContainer}
//           onPress={() => {

//               navigation.navigate("dishDetail", { dish: item });
//             }}
//           >
//           <Text style={styles.title}>
//             {item.name}
//           </Text>
//           <Image 
//             style={styles.foodImg}
//             source={{uri: item.image}}
//           />
//       </TouchableOpacity>


//         )}
//          ListEmptyComponent={
//           <Text>Geen gerechten beschikbaar</Text>
//       }
//       >
//       </FlatList>

//       {/* Grote toevoegknop onderaan */}
//       <TouchableOpacity 
//         style={styles.bottomButton}
//           onPress={() => {
//               navigation.navigate("dishAdd");
//             }}>
//         <Text style={styles.bottomButtonText}>+</Text>
//       </TouchableOpacity>
//       <StatusBar style="auto" />
//     </SafeAreaView>
//   )
// }

// export default DishesListScreen

// const styles =  StyleSheet.create({
//   dishContainer: {
//     flex: 1,
//     backgroundColor: 'white',
//     padding: 20,
//   },
//   itemContainer:{
//     backgroundColor: 'white',
//     borderRadius: 10,
//     shadowColor: '#ffa500',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 3,
//     //width: "100%",
//     marginBottom: 16,
//     padding: 16,
//   },
//   foodImg: {
//     width: '100%',
//     height: 120,
//     borderRadius: 15,
//     shadowColor: '#ffa500',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//   },
//   title: {
//     fontSize: 25,
//     color: '#ffa500',
//     marginBottom: 10,
//   },
//   subTitle: {
//     fontSize: 18,
//     fontStyle: "italic",
//     color: '#ffa500',
//     marginBottom: 10,
//   },
//   description: {
//     fontSize: 14,
//     color: '',
//     lineHeight: 20,
//     padding: 3,
//   },
//   buttonRow: {
//     flexDirection: "row",
//     gap: 12,
//     marginTop: 10,
//   },
//   trashButton: {
//     backgroundColor: "red",
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   penButton: {
//     backgroundColor: "#ffa500",
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "white",
//     fontSize: 24,
//     fontWeight: "bold",
//   },
//   bottomButton: {
//     position: "absolute",
//     bottom: 20,
//     right: 20,
//     backgroundColor: "green",
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   bottomButtonText: {
//     color: "white",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//  stockInfo: {
//     fontSize: 12,
//     color: '#666',
//     marginTop: 2,
//   },
//    center: { flex: 1, alignItems: "center", justifyContent: "center" },
// });


import React, {useEffect} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView  } from 'react-native-safe-area-context';
//import { Dish } from '../../api/dataTypes';

import { useDishesQuery } from  "../api/data";
import { useNavigation } from "@react-navigation/native";
import { DishesStackNavProps } from '../navigation/navigationTypes';
import IngredientQuantityComparison from '../components/IngredientQuantityComparison';


const DishesListScreen = () => {


  const { data: dishes =[], isLoading, isError } = useDishesQuery();

  const navigation = useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();

  //useDishesQuery();
  if (isLoading && !dishes) return <View style={styles.center}><ActivityIndicator /></View>;
  if (isError && !dishes) return <View style={styles.center}><Text>Fout bij ophalen</Text></View>;


  return (
    <SafeAreaView style={styles.dishContainer}>
      <FlatList
        data={dishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem= { ({item}) => (
          <TouchableOpacity 
          style={styles.itemContainer}
          onPress={() => {

              navigation.navigate("dishDetail", { dish: item });
            }}
          >
          <Text style={styles.title}>
            {item.name}
          </Text>
          <Image 
            style={styles.foodImg}
            source={{uri: item.image}}
          />
          <View style={styles.buttonRow}>
                      <IngredientQuantityComparison item={item} />

            </View>
      </TouchableOpacity>


        )}
         ListEmptyComponent={
          <Text>Geen gerechten beschikbaar</Text>
      }
      >
      </FlatList>

      {/* Grote toevoegknop onderaan */}
      <TouchableOpacity 
        style={styles.bottomButton}
          onPress={() => {
              navigation.navigate("dishAdd");
            }}>
        <Text style={styles.bottomButtonText}>+</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </SafeAreaView>
  )
}

export default DishesListScreen

const styles =  StyleSheet.create({
  dishContainer: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
  },
  itemContainer:{
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#ffa500',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    //width: "100%",
    marginBottom: 16,
    padding: 16,
  },
  foodImg: {
    width: '100%',
    height: 120,
    borderRadius: 15,
    shadowColor: '#ffa500',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  title: {
    fontSize: 25,
    color: '#ffa500',
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 18,
    fontStyle: "italic",
    color: '#ffa500',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '',
    lineHeight: 20,
    padding: 3,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 10,
  },
  trashButton: {
    backgroundColor: "red",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  penButton: {
    backgroundColor: "#ffa500",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  bottomButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "green",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  bottomButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

   center: { flex: 1, alignItems: "center", justifyContent: "center" },
});