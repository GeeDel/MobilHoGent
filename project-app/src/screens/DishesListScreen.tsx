import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView  } from 'react-native-safe-area-context';
// import { useSelector } from 'react-redux';
// import { RootState } from "../store/index";
import { Dish } from '../../api/dataTypes';
import { useDishesQuery } from '../../api/data';
import { useNavigation } from "@react-navigation/native";
import { DishesStackNavProps } from '../navigation/navigationTypes';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

//const DishesListScreen: React.FC = () => {
const DishesListScreen = () => {

 // const { isLoading, isError } = useDishesQuery();
    
 // const dishes = useSelector((state: RootState) => state.dishes as Dish[]);
  const { data: dishes, isLoading, isError } = useDishesQuery();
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
          <Text style={styles.subTitle}>
            Beschrijving
          </Text>
          <Text style={styles.description}>
            Dit is de beschrijving.
          </Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.penButton}
              onPress={() => console.log("Prullenbak op", item.name)}
            >
            <Text style={styles.buttonText}><Ionicons name="trash-bin-outline" size={24} color="white" /></Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.trashButton}
              onPress={() => console.log("Pen op", item.name)}
            >
                <Text style={styles.buttonText}><EvilIcons name="pencil" size={24} color="white" /></Text>
            </TouchableOpacity>
          </View>
      </TouchableOpacity>


        )}
         ListEmptyComponent={
          <Text>Geen gerechten beschikbaar</Text>
      }
      >
      </FlatList>

      {/* Grote toevoegknop onderaan */}
      <TouchableOpacity style={styles.bottomButton} onPress={() => console.log("Onderste knop geklikt")}>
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