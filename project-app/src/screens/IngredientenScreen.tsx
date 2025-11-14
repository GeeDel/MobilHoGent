// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const IngredientenScreen = () => {
//   return (
//     <View>
//       <Text>IngredientenScreen</Text>
//     </View>
//   )
// }

// export default IngredientenScreen

// const styles = StyleSheet.create({})
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView  } from 'react-native-safe-area-context';
import { useIngredientsQuery } from '../../api/data';
import { useNavigation } from "@react-navigation/native";
import { DishesTabNavProps } from '../navigation/navigationTypes';
//import { IngredientsStackNavProps } from '../navigation/navigationTypes';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Ionicons from '@expo/vector-icons/Ionicons';



const IngredientsListScreen = () => {
  // Gebruik useIngredientsQuery direct
  const { data: ingredients, isLoading, isError } = useIngredientsQuery();
    
  const navigation = useNavigation<DishesTabNavProps<"ingredientenList">["navigation"]>();

  // Loading states
  if (isLoading && !ingredients) return <View style={styles.center}><ActivityIndicator /></View>;
  if (isError && !ingredients) return <View style={styles.center}><Text>Fout bij ophalen ingrediënten</Text></View>;

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={ingredients}
        keyExtractor={(item) => item.id.toString()}
        renderItem= { ({item}) => (
          <TouchableOpacity 
            style={styles.itemContainer}
            onPress={() => {
             // navigation.navigate("ingredientDetail", { ingredient: item });
            }}
          >
            <View style={styles.headerRow}>
              <Image 
                style={styles.ingredientImg}
                source={{uri: item.image}}
                defaultSource={require('../../assets/ingredient-placeholder.png')}
              />
              <View style={styles.textContainer}>

              </View>
              <View style={styles.details}>
                <Text style={styles.title}>
                  {item.name}
                </Text>
                <Text style={styles.unit}>
                  Eenheid: {item.unit}
                </Text>
            </View>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.penButton}
                onPress={() => console.log("Pen op", item.name)}
              >
                  <Text style={styles.buttonText}><EvilIcons name="pencil" size={24} color="white" /></Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.trashButton}
                onPress={() => console.log("Prullenbak op", item.name)}
              >
              <Text style={styles.buttonText}><Ionicons name="trash-bin-outline" size={24} color="white" /></Text>
              </TouchableOpacity>
            </View>
            </View>
            

          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Geen ingrediënten beschikbaar</Text>
        }
      />
      {/* Grote toevoegknop onderaan */}
      <TouchableOpacity style={styles.bottomButton} onPress={() => console.log("Toevoeg knop geklikt")}>
              <Text style={styles.bottomButtonText}>+</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </SafeAreaView>
  )
}

export default IngredientsListScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
  },
  itemContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#ffa500',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 16,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: 'center',
    marginBottom: 12,
  },
  ingredientImg: {
    width: 80,
    height: 80,
    borderRadius: 30,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    color: '#ffa500', 
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#ffa500', 
    fontWeight: 'bold',
    marginBottom: 4,
  },
  category: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  details: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  unit: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  path: {
    fontSize: 12,
    color: '#888',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 50,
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
  center: { 
    flex: 1, 
    alignItems: "center", 
    justifyContent: "center" 
  },
});