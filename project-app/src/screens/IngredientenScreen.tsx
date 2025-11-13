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
                <Text style={styles.title}>
                  {item.name}
                </Text>
                <Text style={styles.category}>
                  {item.name}
                </Text>
              </View>
            </View>
            
            <View style={styles.details}>
              <Text style={styles.unit}>
                Eenheid: {item.unit}
              </Text>
              <Text style={styles.path}>
                Pad: {item.path}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Geen ingrediënten beschikbaar</Text>
        }
      />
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
    shadowColor: '#4CAF50', // Groen voor ingrediënten
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 16,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ingredientImg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    color: '#4CAF50', // Groen voor ingrediënten
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#4CAF50', // Groen voor ingrediënten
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
  center: { 
    flex: 1, 
    alignItems: "center", 
    justifyContent: "center" 
  },
});