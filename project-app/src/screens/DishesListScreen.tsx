import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView  } from 'react-native-safe-area-context';
import React from 'react';
//import { mockDishes } from '../../api/dishes.mock';
import { useSelector } from 'react-redux';
import { RootState } from "../store/index";


const DishesListScreen = () => {
    
  const dishes = useSelector((state: RootState) => state.dishes);
  
  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <FlatList
        data={dishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem= { ({item}) => (
        <View style={styles.itemContainer}>
        <Image 
          style={styles.imageStyle}
          source={{uri: item.fotoBestandsnaam}}
          />
          
        <Text style={styles.title}>

          {item.gerechtNaam}!

        </Text>
        </View>


        )}
      >
      </FlatList>

      <StatusBar style="auto" />
    </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default DishesListScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  itemContainer: {
    marginVertical: 12,
    alignItems: 'center',
  },
  imageStyle: {
    width: 250,
    height: 180,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1d40be',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
  },
});