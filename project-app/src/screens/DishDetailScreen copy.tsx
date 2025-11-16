import React, {useState} from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity,ActivityIndicator } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";

import { useNavigation, useRoute } from "@react-navigation/native";
import { DishesStackNavProps } from "../navigation/navigationTypes";
import { useDishWithDetails } from '../../api/data';
import { useAppDispatch } from '../hooks/reduxHooks';
import { IngredientDetail } from "../../api/dataTypes";

import { remove } from "../store/dishes/slice";
import { addIngredient, updateIngredient,removeIngredient } from "../store/ingrdients/slice"; 
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

const DishDetailScreen = () => {

    const { params: { dish }, } = useRoute<DishesStackNavProps<"dishDetail">["route"]>();
    const navigation = useNavigation<DishesStackNavProps<"dishDetail">["navigation"]>();

    const { dish: dishWithDetails, isLoading } = useDishWithDetails(dish.id);
    const dispatch = useAppDispatch();
    const [confirmDishDelete, setConfirmDishDelete] = useState(false);

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
                <Text>Ingrediënten laden...</Text>
            </View>
        );
    }

  // Render één ingrediënt
  const renderIngredient = ({ item }: { item: IngredientDetail }) => {
    const [confirmDelete, setConfirmDelete] = useState(false);

    return (
      <Swipeable
        renderRightActions={() => (
          <TouchableOpacity
            style={styles.swipeDelete}
            onPress={() => setConfirmDelete(true)}
          >
            <Ionicons name="trash-bin-outline" size={24} color="white" />
          </TouchableOpacity>
        )}
      >
        <TouchableOpacity
          style={styles.itemContainer}
          onPress={() => navigation.navigate("editIngredient", { ingredient: item })}
        >
          <Image style={styles.itemImg} source={{ uri: item.image }} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.description}>
              {item.name} - {item.requiredQuantity} {item.unit}
            </Text>

            {confirmDelete && (
              <View style={styles.confirmBox}>
                <Text>Wil je dit ingrediënt verwijderen?</Text>
                <View style={styles.confirmRow}>
                  <TouchableOpacity
                    onPress={() => {
                      console.log("Ingrediënt verwijderen:", item.id);
                      setConfirmDelete(false);
                    }}
                  >
                    <Text style={styles.confirmYes}>Ja</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setConfirmDelete(false)}>
                    <Text style={styles.confirmNo}>Nee</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </Swipeable>
    );
  };
      return;
        // <View style={styles.dishContainer}>
        //   <Text style={styles.title}>
        //     {dish.name}
        //   </Text>
        //   <Image 
        //     style={styles.dishImg}
        //     source={{uri: dish.image}}
        //     />
        //     <Text style={styles.subTitle}>
        //       Ingrediënten
        //     </Text>
        //       {dishWithDetails?.ingredientDetails && dishWithDetails.ingredientDetails.length > 0 ? (
        //           <FlatList
        //            data= {dishWithDetails?.ingredientDetails}
        //            keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        //             renderItem= { ({item}) => (
        //               <View style={styles.itemContainer} >
        //                   <Image 
        //                       style={styles.itemImg}
        //                       source={{uri: item.image}}
        //                   /> 
        //                   <Text style={styles.description}>               
        //                       {item.name} - {item.requiredQuantity} {item.unit}
        //                   </Text>
        //                   <View style={styles.buttonRow}>
        //                     <TouchableOpacity
        //                       style={styles.penButton}
        //                       onPress={() => console.log("Pen op", item.name)}
        //                     >
        //                         <Text style={styles.buttonText}><EvilIcons name="pencil" size={24} color="white" /></Text>
        //                     </TouchableOpacity>
        //                     <TouchableOpacity
        //                       style={styles.trashButton}
        //                       onPress={() => console.log("Prullenbak op", item.name)}
        //                     >
        //                     <Text style={styles.buttonText}><Ionicons name="trash-bin-outline" size={24} color="white" /></Text>
        //                     </TouchableOpacity>
        //                   </View>
        //               </View>
        //              )}/>
        //             )
        //         : (<Text style={styles.noIngredients}>Geen ingrediënten gevonden</Text>)}
        //       {/* Grote toevoegknop onderaan */}
        //       <TouchableOpacity style={styles.bottomButton} onPress={() => console.log("Toevoeg knop geklikt")}>
        //               <Text style={styles.bottomButtonText}>+</Text>
        //       </TouchableOpacity>
        //   </View>

 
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
    flexDirection: "row",
    justifyContent: "space-between",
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
       noIngredients: {
        textAlign: 'center',
        fontSize: 16,
        color: '#666',
        marginTop: 20,
    },
      noIngredients: {
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    marginTop: 20,
  },
  swipeDelete: {
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
  },
  confirmBox: {
    marginTop: 8,
    padding: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
  },
  confirmRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 5,
  },
  confirmYes: { color: "red", fontWeight: "bold" },
  confirmNo: { color: "green", fontWeight: "bold" },
});