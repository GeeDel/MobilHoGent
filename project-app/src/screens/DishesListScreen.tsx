import React, { useState} from 'react';
import { useIsFocused } from "@react-navigation/native";
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView  } from 'react-native-safe-area-context';
//import { Dish } from '../../api/dataTypes';
import { useDishesQuery } from  "../api/data";
import { useNavigation } from "@react-navigation/native";
import { DishesStackNavProps } from '../navigation/navigationTypes';
import IngredientStockComparison from '../components/IngredientStockComparison';
//
import { AntDesign } from '@expo/vector-icons';


const DishesListScreen = () => {


  const { data: dishes =[], isLoading, isError } = useDishesQuery(  );   // vroeger {enabled: isFocused}
  const navigation = useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();
  const [serverError, setServerError] = useState<boolean>(false);
  const isFocused = useIsFocused(); 
  if (!isFocused) return null;


  //useDishesQuery();
  if (isLoading && !dishes) return <View style={styles.center}><ActivityIndicator /></View>;
  if (isError && !dishes) return <View style={styles.center}><Text>Fout bij ophalen</Text></View>;

  return (
    <SafeAreaView style={styles.dishContainer}>
        { (serverError) && (
          <TouchableOpacity style={styles.errorTextContainer}
            onPress={() => setServerError(false)} 
          >
              <Text>Serverfout</Text>
              <AntDesign name="close" size={24} color="white" style={{position:"absolute", right:5, top:5}} />
          </TouchableOpacity>
      )
      }
      <FlatList
        data={dishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem= { ({item}) => (
          <TouchableOpacity 
          style={styles.itemContainer}
          onPress={() => {
              navigation.navigate("dishDetail", {id : item.id});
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
                      <IngredientStockComparison item={item} />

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
    padding: 10,
    gap:15
  },
  itemContainer:{
    backgroundColor: "#FCF9E6",
    borderRadius: 10,
    shadowColor: '#ffa500',
    shadowOffset: { width: 15, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 10,
    marginBottom: 30,
  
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
    fontFamily: "AppFont",
    fontSize: 25,
    color: '#ffa500',
    marginBottom: 10,
  },
  subTitle: {
    fontFamily: "AppFont",
    fontSize: 18,
    fontStyle: "italic",
    color: '#ffa500',
    marginBottom: 10,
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
    fontSize: 30,
    fontWeight: "bold",
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    fontFamily: "AppFont",
    color: "white",
    fontSize: 18,
  },
  errorTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
    backgroundColor:"#FF8A8A",
    marginBottom: 10
  },
});