import { StyleSheet, Text, View, Image, ActivityIndicator } from 'react-native';
import React from 'react';
import { useNavigation, useRoute } from "@react-navigation/native";
import { DishesStackNavProps } from "../navigation/navigationTypes";
import { FlatList } from 'react-native-gesture-handler';
import { useDishWithDetails } from '../../api/data';

const DishDetailScreen = () => {

    const { params: { dish }, } = useRoute<DishesStackNavProps<"dishDetail">["route"]>();
    const navigation = useNavigation<DishesStackNavProps<"dishDetail">["navigation"]>();

    const { dish: dishWithDetails, isLoading } = useDishWithDetails(dish.id);

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
                <Text>Ingrediënten laden...</Text>
            </View>
        );
    }
    return (
        <View style={styles.dishContainer}>
          <Text style={styles.title}>
            {dish.name}
          </Text>
          <Image 
            style={styles.dishImg}
            source={{uri: dish.image}}
            />
            <Text style={styles.subTitle}>
              Ingrediënten
            </Text>
              {dishWithDetails?.ingredientDetails && dishWithDetails.ingredientDetails.length > 0 ? (
                  <FlatList
                   data= {dishWithDetails?.ingredientDetails}
                   keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                    renderItem= { ({item}) => (
                        <View 
                        style={styles.itemContainer} >
                           <Image 
                              style={styles.itemImg}
                              source={{uri: item.image}}
                          /> 
                          <Text style={styles.description}>               
                              {item.name} - {item.requiredQuantity} {item.unit}
                          </Text>

                          </View>
                     )}/>
                    )
                : (<Text style={styles.noIngredients}>Geen ingrediënten gevonden</Text>)}
                </View>
        )
    };
 
export default DishDetailScreen;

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
  dishImg: {
    width: '100%',
    height: 120,
    borderRadius: 15,
    shadowColor: '#ffa500',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  itemImg: {
    width: "20%",
    height: 80,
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
       noIngredients: {
        textAlign: 'center',
        fontSize: 16,
        color: '#666',
        marginTop: 20,
    },
});