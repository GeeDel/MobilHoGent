import React, { useState , useEffect, useRef} from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Modal
} from "react-native";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import * as ImagePicker from "expo-image-picker";
import { useNavigation, useRoute } from "@react-navigation/native";
import { DishesStackNavProps } from "../navigation/navigationTypes";
import { FlatList } from "react-native-gesture-handler";
import { useDishWithDetails, usePoductsQuery } from "../api/data";
import { useUpdateDishMutation } from "../api/data";
import { IngredientDetail } from "../api/dataTypes";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { add, remove } from "../store/tempOrders/slice";
import IngredientModal from "../components/IngredientModal";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import AppTextInput from "../components/AppTextInput";


const DishDetailScreen = () => {
  const { params: { dish },
  } = useRoute<DishesStackNavProps<"dishDetail">["route"]>();


  const navigation = useNavigation<DishesStackNavProps<"dishDetail">["navigation"]>();
  const { dish: dishWithDetails, isLoading } = useDishWithDetails(dish.id);
  const { data: products, isError } = usePoductsQuery();
  const updateDishMutation = useUpdateDishMutation();
  const minQuantityDishes = useAppSelector<number>((storeState) => storeState.minQuote.value);

// modusbeheer
  const [editMode, setEditMode] = useState(false);

  // lokale edit states
  const [editedName, setEditedName] = useState(dish.name);
  const [editedImageUri, setEditedImageUri] = useState(dish.image);
  // const [editedIngredients, setEditedIngredients] = useState<IngredientDetail[]>(dishWithDetails?.ingredientDetails || []);
  // Volgende vermijdt te veel renders....
  const [editedIngredients, setEditedIngredients] = useState<IngredientDetail[]>(() => {
    // Initial state gebaseerd op dishWithDetails
    return dishWithDetails?.ingredientDetails?.map(ing => ({
      ...ing,
      isNew: false
    })) || [];
  });
   // 2. Update als dishId verandert (navigatie naar ander gerecht)
  useEffect(() => {
    if (dishWithDetails?.ingredientDetails) {
      setEditedIngredients(
        dishWithDetails.ingredientDetails.map(ing => ({
          ...ing,
          isNew: false
        }))
      );
    } else {
      setEditedIngredients([]); // Reset als geen ingrediënten
    }
  }, [dish.id]);
  // modal state
  const [modalVisible, setModalVisible] = useState(false);

    //oneindige lus voorkomen....
    const hasInitialized = useRef(false);
    useEffect(() => {
    // Alleen bij eerste keer laden, of als dishWithDetails echt verandert
    if (dishWithDetails?.ingredientDetails && !hasInitialized.current) {
      setEditedIngredients(dishWithDetails.ingredientDetails.map(ing => ({
        ...ing,
        isNew: false
      })));
      hasInitialized.current = true;
      console.log("Initial ingredients loaded");
    }
  }, [dishWithDetails]);
  //
  const [confirmDishDelete, setConfirmDishDelete] = useState(false);
  const [confirmDeleteIngredientId, setConfirmDeleteIngredientId] = useState<number | null>(null);

  const dispatch = useAppDispatch();
  const tempOrders = useAppSelector((storeState) => storeState.tempOrders);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: "images",});    // ImagePicker.MediaTypeOptions.Images }
    if (!result.canceled) {
      setEditedImageUri(result.assets[0].uri);
    }
  };


  const handleSave = () => {
    updateDishMutation.mutate({
      id: dish.id,
      name: editedName,
      image: editedImageUri,
      ingredients: editedIngredients.map(i => ({ id: i.id, quantity: i.requiredQuantity }))
    });
    setEditMode(false);
  };

  const handleCancel = () => {
    setEditedName(dish.name);
    setEditedImageUri(dish.image);
    setEditedIngredients(dishWithDetails?.ingredientDetails || []);
    setEditMode(false);
  };

    const handleSaveIngredients = () => {
    // Hier zou je de API call doen om de ingrediënten op te slaan
    const newIngredients = editedIngredients.filter(ing => ing.isNew);
    const existingIngredients = editedIngredients.filter(ing => !ing.isNew);
    
    console.log('Nieuwe ingrediënten:', newIngredients);
    console.log('Bestaande ingrediënten:', existingIngredients);
    
    // Voor nieuwe ingrediënten: standaard hoeveelheid instellen of user laten invullen
    alert( `${newIngredients.length} nieuwe ingrediënten toegevoegd: pas de hoeveelheden aan`);
  };

  const handleQuantityEdit = (ingredientId: number, newQuantity: number) => {
    setEditedIngredients(prev => 
      prev.map(ing => 
        ing.id === ingredientId 
          ? { ...ing, requiredQuantity: newQuantity }
          : ing
      )
    );
  };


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
              {/* <TouchableOpacity
                style={styles.itemContainer}
                onPress={() => {
                  console.log("Ingrediënt bewerken:", item.name);

                }}
              >  */}
                <Image style={styles.itemImg} source={{ uri: item.image }} />

                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={styles.description}> {item.name} </Text>

                
                  { editMode ? (
                    <AppTextInput
                      icon = { (color)  => <MaterialCommunityIcons name="food-variant" size={18} color={color}/>} 
                      placeholder=""
                      value={String(item.requiredQuantity)}
                      keyboardType="numeric"
                      onChangeText={(val) => {
                        const updated = editedIngredients.map(i =>
                          i.id === item.id ? { ...i, requiredQuantity: Number(val) } : i
                        );
                        setEditedIngredients(updated);
                      }}
                    >
                    </AppTextInput>
                  ) : (
                      <Text style={styles.stockInfo}>
                        Nodig: {item.requiredQuantity} {item.unit}
                        {item.isNew && ' ✨'}
                      </Text>
                  )
                  }

                  {/* Toon stock informatie voor dit ingredient*/}
                  <Text style={styles.stockInfo}>
                        Voorraad: {( totalStock < (item.requiredQuantity * 2)) &&         
                    <Entypo name="cross" size={24} color="red" />   }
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
              {/* </TouchableOpacity> */}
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
          {editMode ? (
            <AppTextInput

              value={editedName}
              onChangeText={setEditedName}
            />
          ) : (
            <Text style={styles.title}>{editedName}</Text>
          )}
          <Image style={styles.dishImg}  source={{ uri: editedImageUri || dishWithDetails?.image }}  />
          {editMode && (
            <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
                <Text style={styles.imageButtonText}>Wijzig afbeelding</Text>
            </TouchableOpacity>
            )}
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
      {dishWithDetails?.ingredientDetails && editedIngredients.length > 0 ? (
        <FlatList
          //data={dishWithDetails.ingredientDetails as IngredientDetail[]}
          data= {editedIngredients}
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

      {/* Modal voor ingrediënt toevoegen */}
      <IngredientModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        allProducts={products || []} // lijst van alle beschikbare producten
        selectedIngredients={editedIngredients}
        onConfirm={(newSelection) => {
          console.log("Detail onConfirm", editedIngredients);

          setEditedIngredients(newSelection)}}
      />
      {/* Toevoegknop */}
      { editMode ? (

        <View style={styles.footerButtons}>
          <TouchableOpacity 
            style={styles.footerLeftButton}
            onPress={handleSave}
          >
            <MaterialCommunityIcons 
              name="content-save-all-outline" 
              size={32} 
              color="white" 
            />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.footerCenterButton}
            onPress={handleCancel}
          >
            <MaterialIcons 
              name="cancel" 
              size={28} 
              color="white" 
            />
            <Text style={styles.footerButtonText}>Annuleren</Text>
          </TouchableOpacity>
        <TouchableOpacity
        style={styles.bottomRightButton}
        onPress={() => setModalVisible(true)
         // navigation.navigate("ingredientAdd", { dish: dish});

        }
        
      >
            <Entypo name="add-to-list" size={24} color="white" />
          </TouchableOpacity>
      </View>
      
      ) :(

      <TouchableOpacity
        style={styles.bottomRightButton}
        onPress={() => 
        { setEditMode(true)
         // navigation.navigate("ingredientAdd", { dish: dish});
        }}
        
      >
        <FontAwesome6 name="pen" size={24} color="white" />
      </TouchableOpacity>
        
      )
      }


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
  modalContainer: { 
    flex: 1,
    padding: 20
  },
  itemImg: {
    width: 60,
    height: 60,
    borderRadius: 15,
  },
  imageButton: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#4CAF50',
    borderRadius: 20,
  },
    imageButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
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
  quantityInput: { 
    borderWidth: 1,
    padding: 4,
    width: 60
  },
  bottomRightButton: {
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
  footerButtons: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  footerLeftButton: {
    alignSelf: "flex-start",
    backgroundColor: "green",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  footerCenterButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F44336',
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 10,
  },
  
  footerRightButton: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 10,
  },
    footerCircleButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerButtonText: {
    color: 'white',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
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
