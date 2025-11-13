import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView  } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { RootState } from "../store/index";
import { Dish } from '../../api/dishTypes';
import { useDishesQuery } from '../../api/dishes';
import { useNavigation } from "@react-navigation/native";
import { DishesStackNavProps } from '../navigation/navigationTypes';


//const DishesListScreen: React.FC = () => {
const DishesListScreen = () => {

  const { isLoading, isError } = useDishesQuery();
    
  const dishes = useSelector((state: RootState) => state.dishes as Dish[]);
  const navigation = useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();

  //useDishesQuery();
  if (isLoading && dishes.length === 0) return <View style={styles.center}><ActivityIndicator /></View>;
  if (isError && dishes.length === 0) return <View style={styles.center}><Text>Fout bij ophalen</Text></View>;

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

            {item.gerechtNaam}

          </Text>
          <Image 
            style={styles.foodImg}
            source={{uri: item.fotoBestandsnaam}}
            />
            <Text style={styles.subTitle}>
              Beschrijving
            </Text>
            <Text style={styles.description}>
              Dit is de beschrijving.
            </Text>
            

          </TouchableOpacity>


        )}
         ListEmptyComponent={
          <Text>Geen gerechten beschikbaar</Text>
      }
      >
      </FlatList>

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

//   foodcontainer: {
//     flex: 1,
//     backgroundColor: 'white',
//     borderRadius: 10,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 3,
//   },
//   itemContainer: {
//     marginVertical: 12,
//     alignItems: 'center',
//   },
//   imageStyle: {
//     width: 250,
//     height: 180,
//     resizeMode: 'cover',
//     borderRadius: 8,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#1d40be',
//     marginTop: 8,
//   },
//   subtitle: {
//     fontSize: 14,
//     color: '#555',
//   },
//    center: { flex: 1, alignItems: "center", justifyContent: "center" },
// });