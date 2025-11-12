import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { useNavigation, useRoute } from "@react-navigation/native";
import { DishesStackNavProps } from "../navigation/navigationTypes";
import { FlatList } from 'react-native-gesture-handler';

const DishDetailScreen = () => {

    const { params: { dish }, } = useRoute<DishesStackNavProps<"dishDetail">["route"]>();
console.log(dish);
     const navigation =
    useNavigation<DishesStackNavProps<"dishDetail">["navigation"]>();


    return (
        <View style={styles.foodContainer}>
          <Text style={styles.title}>

            {dish.gerechtNaam}

          </Text>
          <Image 
            style={styles.foodImg}
            source={{uri: dish.fotoBestandsnaam}}
            />
            <Text style={styles.subTitle}>
              Ingrediënten
            </Text>
                  <FlatList
                    data={dish.gerechtIngredienten}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem= { ({item}) => (
                        <View 
                        style={styles.foodContainer} >
                        <Text style={styles.title}>
                
                            {item.id}
                
                        </Text>
                        <Image 
                            style={styles.foodImg}
                            source={{uri: item.eenheid}}
                            />
                            <Text style={styles.subTitle}>
                            Beschrijving
                            </Text>
                            <Text style={styles.description}>
                            Dit is de beschrijving.
                            </Text>
                            
                
                        </View>
                   
            
            
                     )}/>
                </View>
        )
    };
 
export default DishDetailScreen;

const styles =  StyleSheet.create({
  foodContainer: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#ffa500',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3, // Android
    width: "100%",
    padding: 20,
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