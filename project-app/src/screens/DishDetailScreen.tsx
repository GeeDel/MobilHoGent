import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import { useNavigation, useRoute } from "@react-navigation/native";
import { DishesStackNavProps } from "../navigation/navigationTypes";
import { FlatList } from "react-native-gesture-handler";
import { useDishWithDetails } from "../api/data";
import { IngredientDetail } from "../api/dataTypes";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { add, remove } from "../store/tempOrders/slice";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';


const DishDetailScreen = () => {
  const { params: { dish },
  } = useRoute<DishesStackNavProps<"dishDetail">["route"]>();
  const navigation = useNavigation<DishesStackNavProps<"dishDetail">["navigation"]>();
  const { dish: dishWithDetails, isLoading } = useDishWithDetails(dish.id);
  const minQuantityDishes = useAppSelector<number>((storeState) => storeState.minQuote.value);


  const [confirmDishDelete, setConfirmDishDelete] = useState(false);
  const [confirmDeleteIngredientId, setConfirmDeleteIngredientId] = useState<number | null>(null);

  const dispatch = useAppDispatch();
  const tempOrders = useAppSelector((storeState) => storeState.tempOrders);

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
    const isConfirmingDelete = confirmDeleteIngredientId === item.id;
    const totalStock = item.stock?.reduce((total, stockItem) => total + stockItem.quantity, 0) || 0;
    
    return (
      <Swipeable
        renderRightActions={() => (
          <TouchableOpacity
            style={styles.swipeDelete}
            onPress={() => setConfirmDeleteIngredientId(item.id || null)}
          >
            <Ionicons name="trash-bin-outline" size={24} color="white" />
          </TouchableOpacity>
        )}
      >
        <TouchableOpacity
          style={styles.itemContainer}
          onPress={() => {
            console.log("Ingrediënt bewerken:", item.name);

          }}
        >
          <Image style={styles.itemImg} source={{ uri: item.image }} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.description}>
          

              {item.name} - {item.requiredQuantity} {item.unit}
              {(totalStock < (item.requiredQuantity * minQuantityDishes)) &&    <Entypo name="cross" size={24} color="red" /> }
            </Text>
            {/* Toon stock informatie voor dit ingredient*/}
            <Text style={styles.stockInfo}>
                   Voorraad: {( totalStock < (item.requiredQuantity * 2)) &&         
               <Entypo name="cross" size={24} color="red" />
                              }

             </Text>

           {/* Details per aankoop */}
            <FlatList
              data={item.stock}
              keyExtractor={(stockItem) => stockItem.id.toString()}
              renderItem={({ item: stockItem }) => (
                <View key={stockItem.id} style={{ marginLeft: 10 }}>
                  <Text style={styles.stockInfo}>
                 • {stockItem.quantity} {stockItem.unit} (vervalt: {stockItem.expiryDate})
                  {/*   {stockItem.batchNumber && ` - batch ${stockItem.batchNumber}`}   */}
                  </Text>
                </View>
               )}
              ></FlatList>

{/* 
           {item.stock?.map((stockItem) => (
            <View key={stockItem.id} style={{ marginLeft: 10 }}>
              <Text style={styles.stockInfo}>
                • {stockItem.quantity} {stockItem.unit} (vervalt: {stockItem.expiryDate})
              </Text>
            </View>
          ))} 
*/}
          <TouchableOpacity
            onPress={() => {
              if (tempOrders.some((f) => f.id === item.id)) {
                dispatch(remove(item.id));
              } else {
                dispatch(add(item));
              }
            }}
            style={[
              styles.orderButton, 
              tempOrders.some((f) => f.id === item.id) ? styles.orderOn : styles.orderOff
            ]}
          >
            <Feather 
              style={tempOrders.some((f) => f.id === item.id) ? styles.orderOn : styles.orderOff} 
              name="book-open" 
            />
          </TouchableOpacity>
          

            {isConfirmingDelete && (
              <View style={styles.confirmBox}>
                <Text>Wil je dit ingrediënt verwijderen?</Text>
                <View style={styles.confirmRow}>
                  <TouchableOpacity
                    onPress={() => {
                    setConfirmDeleteIngredientId(null);}
                    }
                  >
                    <Text style={styles.confirmYes}>Ja</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => {
                    setConfirmDeleteIngredientId(null);}
                  }>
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

  return (
    <View style={styles.dishContainer}>
      <Swipeable
        renderRightActions={() => (
          <TouchableOpacity
            style={styles.swipeDelete}
            onPress={() => setConfirmDishDelete(true)}
          >
            <Ionicons name="trash-bin-outline" size={24} color="white" />
          </TouchableOpacity>
        )}
      >
        <TouchableOpacity
          onPress={() => {
            console.log("Gerecht geduwd:", dish.name);
          }
          }
          onLongPress={() => {
              console.log("Gerecht lang geduwd:", dish.name);
          }}
        >
          <Text style={styles.title}>{dish.name}</Text>
          <Image style={styles.dishImg} source={{ uri: dish.image }} />
        </TouchableOpacity>
      </Swipeable>

      {confirmDishDelete && (
        <View style={styles.confirmBox}>
          <Text>Wil je dit gerecht verwijderen?</Text>
          <View style={styles.confirmRow}>
            <TouchableOpacity
              onPress={() => {
                console.log("Gerecht verwijderen  met Id:", dish.id);
                navigation.goBack();
              }}
            >
              <Text style={styles.confirmYes}>Ja</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setConfirmDishDelete(false)}>
              <Text style={styles.confirmNo}>Nee</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      <Text style={styles.subTitle}>Ingrediënten</Text>
      {dishWithDetails?.ingredientDetails && dishWithDetails.ingredientDetails.length > 0 ? (
        <FlatList
          data={dishWithDetails.ingredientDetails as IngredientDetail[]}
          keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
          renderItem={renderIngredient}
        />
      ) : (
        <Text style={styles.noIngredients}>Geen ingrediënten gevonden</Text>
      )}
      <View style={styles.confirmRow}>
        <Entypo name="cross" size={24} color="red"/>
        <Text>: onvoldoende voor {minQuantityDishes} gerechten.</Text>
      </View>
      <Text style={styles.subTitle}>Bereiding</Text>
        <Text style={styles.description}>
          Dit is de bereiding.
        </Text>

      {/* Toevoegknop */}
      <TouchableOpacity
        style={styles.bottomButton}
        onPress={() => 
        {
          const newIngredient: IngredientDetail = {
            id: 99,
            name: "Komkommer",
            path: "",
            unit: "gram",
            image: "https://www.themealdb.com/images/ingredients/cucumber.png",
            category: "extra",
            requiredQuantity: 100,
            requiredUnit: "g",
          };
          console.log("Ingrediënt toevoegen", newIngredient);
          navigation.navigate("ingredientAdd", { dish: dish});

        }}
        
      >
        <Text style={styles.bottomButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DishDetailScreen;

const styles = StyleSheet.create({
  dishContainer: {
    flex: 1,
    backgroundColor: "white",
    padding: 20,
  },
  dishImg: {
    width: "100%",
    height: 120,
    borderRadius: 15,
  },
  itemContainer: {
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  itemImg: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },
  title: {
    fontSize: 25,
    color: "#ffa500",
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 18,
    fontStyle: "italic",
    color: "#ffa500",
    marginVertical: 10,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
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
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    marginTop: 20,
  },
  swipeDelete: {
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    width: 60,
    height: 60,
    borderRadius: 40,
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
  stockInfo: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  confirmYes: { color: "red", fontWeight: "bold" },
  confirmNo: { color: "green", fontWeight: "bold" },
  orderButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    marginTop: 10,
    padding: 10,
    borderRadius: 25,
    alignItems: "center",
    height: 40,
    width: 40,
  },
  orderOn:{ 
    backgroundColor: "#ffa500",
    color: "white",
  },
  orderOff:{
    backgroundColor: "white",
    color: "#ffa500",
  },
});
