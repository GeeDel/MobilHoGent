import React, { useState , useEffect} from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Modal
} from "react-native";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  documentId,
  FieldValue,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Unsubscribe,
  where,
} from "firebase/firestore";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { add, remove } from "../store/tempOrders/slice";
import { StatusBar } from "expo-status-bar";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import * as ImagePicker from "expo-image-picker";
import { useNavigation, useRoute } from "@react-navigation/native";
import { DishesStackNavProps } from "../navigation/navigationTypes";
import { FlatList } from "react-native-gesture-handler";
import { useDishWithDetails, useProductsQuery } from "../api/data";
import { useUpdateDishMutation } from "../api/data";
import { IngredientDetail } from "../api/dataTypes";
import { db } from "../config/firebase";

import IngredientModal from "../components/IngredientModal";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import AppTextInput from '../components/AppTextInput';

const detailValidationScherma = Yup.object().shape({
  name: Yup.string().min(2,"Minstens 2 karakters").required("Het gerecht moet een naam hebben."),
  ingredients: Yup.array().of(
    Yup.object({
      requiredQuantity: Yup.number().positive('Aantal moet positief zijn').required('Hoeveelheid is verplicht'),
    })
  ).min(1, 'Er moet ten minste één ingrediënt zijn'),
})



const DishDetailScreen = () => {
  const { params: { id },
  } = useRoute<DishesStackNavProps<"dishDetail">["route"]>();

  const navigation = useNavigation<DishesStackNavProps<"dishDetail">["navigation"]>();
  const { dish: dishWithDetails, isLoading } = useDishWithDetails(id);
  const { data: products, isError } = useProductsQuery();
  const updateDishMutation = useUpdateDishMutation();
  const minQuantityDishes = useAppSelector<number>((storeState) => storeState.minQuote.value);
// modusbeheer
  const [editMode, setEditMode] = useState(false);
const [serverError, setServerError] = useState(false);

  // edit states
  const [editedName, setEditedName] = useState(dishWithDetails?.name);
  const [editedImageUri, setEditedImageUri] = useState(dishWithDetails?.image);
  const [editedIngredients, setEditedIngredients] = useState<IngredientDetail[]>([]);
  //  modal state
 const [modalVisible, setModalVisible] = useState(false);
 //
useEffect(() => {
  if (dishWithDetails ) {
    if( !editMode){
      setEditedName( dishWithDetails.name);
      setEditedImageUri(dishWithDetails.image);      
    } else{
      // aanduiding dat servergegeven in de tssentijd zijn gewijzigd

    }
  }
}, [dishWithDetails])

//

useEffect(() => {
  const serverIngredients = dishWithDetails?.ingredientDetails ?? [];
  setEditedIngredients(prev =>
    serverIngredients.map(serverIng => {
      const localIng = prev.find(p => p.id === serverIng.id);
      return {
        ...serverIng,
        name: localIng?.isNew && !editMode ? localIng?.name : serverIng.name,
        quantity: localIng?.isNew && !editMode ? localIng?.requiredQuantity : serverIng.requiredQuantity,
        isNew: localIng?.isNew ?? false,
        unit: serverIng.unit,
      };
    })

);
}, [dishWithDetails?.ingredientDetails]);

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


  // const handleSave = () => {
  //   updateDishMutation.mutate({
  //     id: id,
  //     name: editedName,
  //     image: editedImageUri,
  //     ingredients: editedIngredients.map(i => ({ id: i.id, quantity: i.requiredQuantity }))
  //   });
  //   setEditMode(false);
  // };

  const handleCancel = () => {
    setEditedName(dishWithDetails?.name);
    setEditedImageUri(dishWithDetails?.image);
    setEditedIngredients(dishWithDetails?.ingredientDetails || []);
    setEditMode(false);
  };


// https://img.static-rmg.be/a/food/image/q75/w640/h400/1103362/coq-au-vin.jpg

const handleUpdate = async () => {

console.log("start handleUpdate");
  const dishToUpdate = {
    name: editedName,
    image: editedImageUri,
    ingredients: editedIngredients.map( (i) => ({
        ingredientId: i.id,
        quantity: i.requiredQuantity,
    }))
  };
  const docId = dishWithDetails ? dishWithDetails.id : "";
console.log(dishToUpdate);
  try{
    const docRef = doc(db, `dishes`, docId);  
 //   await setDoc(docRef, dishToUpdate, {merge:true});
    setServerError(false);
    setEditMode(false);
  } catch (error) {
      console.log(error);
      setServerError(true);
  };
};
    const { setFieldValue, handleChange, handleBlur, handleSubmit, values, errors, touched } = useFormik({
      validationSchema: detailValidationScherma,
      initialValues: { name: dishWithDetails?.name , image:editedImageUri,  ingredients: dishWithDetails?.ingredientDetails || []},
      onSubmit: () => { 
        setEditedName(values.name);
        setEditedImageUri(values.image);
      },
      });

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
          // index
          const index = item.id;    //values.ingredients?.findIndex(ing => ing.id === item.id);


          return (
            <Swipeable
              containerStyle={styles.itemContainer}
              renderRightActions={() => (
                <TouchableOpacity
                  style={styles.swipeDelete}
                  onPress={() => setConfirmDeleteIngredientId(item.id || null)}
                >
                  <Ionicons name="trash-bin-outline" size={24} color="white" />
                </TouchableOpacity>
              )}
            >
            <View style={{flexDirection:"row", justifyContent:"flex-start", alignItems:"center", gap: 8}}>
              <Image style={styles.itemImg} source={{ uri: item.image }} />
              
              {editMode && item.isNew && (
                <MaterialIcons name="fiber-new" size={28} color="yellow" />
              )}

              <Text style={[styles.description, {width: '25%'}]}> {item.name} </Text>

              {editMode ? (
                <View style={{flexDirection:"row", alignItems: "center", width: '45%'}}>
                  <View style={{flex: 1}}>
                    <AppTextInput
                      icon={(color) => <MaterialCommunityIcons name="food-variant" size={18} color={color}/>}
                      placeholder=""
                      value={item.requiredQuantity?.toString()}   // String(item.requiredQuantity
                      keyboardType="numeric"
onChangeText={(text) => {
  const quantity = parseFloat(text);
  console.log("ik sta binnen onChangeText",values.ingredients);

  // Controleer of de invoer een geldig getal is
  if (!isNaN(quantity)) {
    // Update het ingrediënt op basis van de juiste index
    const updatedIngredients = values.ingredients.map((ingredient, idx) => {
      // Als dit het juiste ingrediënt is, werk dan de requiredQuantity bij
       // console.log("ik sta binnen onChangeText",values.ingredients);
      console.log("ingredient",ingredient);
      if (idx === index) {
        const i =  { ...ingredient, requiredQuantity: quantity };  // Update alleen de requiredQuantity
        console.log("aangepast onChangetext", i);
        return i;
      }
      
      return ingredient;  // Anders geef het originele ingrediënt terug
    });

    // Werk de ingredients array in Formik bij
    setFieldValue('ingredients', updatedIngredients); 
  } else {
    console.log("Ongeldige hoeveelheid:", text);
  }
}}
                      // onChangeText={(text) => {
                      //   // Zet de tekst om naar een getal. parseFloat kan decimale getallen aan.
                      //   const quantity = parseFloat(text);

                      //   // Controleer of de waarde een geldig getal is
                      //   if (!isNaN(quantity)) {
                      //     setFieldValue(`ingredients[${index}].requiredQuantity`, quantity);
                      //   } else {
                      //     // Als het geen geldig getal is, kun je een foutmelding geven of niks doen
                      //     console.log("Ongeldige hoeveelheid:", text);
                      //   }
                      // }}
onSubmitEditing={() => {
  // Zorg ervoor dat we alleen het juiste ingrediënt bijwerken
  const updatedIngredients = [...values.ingredients];  // Maak een kopie van de ingrediënten array
  const ingredientIndex = updatedIngredients.findIndex(i => i.id === item.id);  // Vind het juiste ingrediënt
  
  if (ingredientIndex !== -1) {
    updatedIngredients[ingredientIndex] = { 
      ...updatedIngredients[ingredientIndex], 
      requiredQuantity: values.ingredients[ingredientIndex].requiredQuantity, // Update de juiste hoeveelheid
      isNew: false  // Dit kan ook een andere waarde zijn, afhankelijk van je logica
    };
    
    // Werk Formik bij met de gewijzigde array
    setFieldValue('ingredients', updatedIngredients);

    // Werk ook de lokale state bij, als nodig
    setEditedIngredients(updatedIngredients);
  }
}}

                    />


                      

                  </View>
                  <Text style={{minWidth: 40}}>{item.unit}</Text>
                </View>
              ) : (
                <Text style={[styles.stockInfo, {width: '45%', textAlign: 'right'}]}>
                  Nodig: {item.requiredQuantity} {item.unit}
                </Text>
              )}
            </View>

                  {/* Toon stock informatie voor dit ingredient*/}
                  <Text style={styles.stockInfo}>
                        Voorraad: {( totalStock < (item.requiredQuantity * minQuantityDishes)) &&         
                    <Entypo name="cross" size={24} color="red" />   }
                  </Text>

                {/* Details per aankoop */}
                  <FlatList
                    data={item.stock}
                    keyExtractor={(stockItem) => stockItem.id.toString()}
                    renderItem={({ item: stockItem }) => (
                      <View key={stockItem.id} style={{ marginLeft: 10 }}>
                        <Text style={styles.stockInfo}>
                      • {stockItem.quantity}  {item.unit} (vervalt: {stockItem.expiryDate})
                        {/*   {stockItem.batchNumber && ` - batch ${stockItem.batchNumber}`}   */}
                        </Text>
                      </View>
                    )}
                    ></FlatList>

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
                    size={20}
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
              {/* </TouchableOpacity> */}
            </Swipeable>
          );
      };



  return (
    <View style={styles.dishContainer}>
  
      { (serverError) && (
          <TouchableOpacity style={styles.errorTextContainer}
            onPress={() => setServerError(false)} 
          >
              <Text>Serverfout</Text>
              <AntDesign name="close" size={24} color="white" style={{position:"absolute", right:5, top:5}} />
          </TouchableOpacity>
      )
      }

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
            console.log("Gerecht geduwd:", dishWithDetails?.name);
          }
          }
          onLongPress={() => {
              console.log("Gerecht lang geduwd:", dishWithDetails?.name);
          }}
        >
          {editMode ? (
            <AppTextInput
              icon = { (color)  => <MaterialCommunityIcons name="rename" size={18} color={color}/>} 
              value={values.name ?? ""}
              onChangeText={handleChange("name")}
              onBlur={handleBlur("name")}
              keyboardType="default"
              error={errors.name}
              touched={touched.name}
              returnKeyType="done"
              onSubmitEditing={() => { setEditedName(values.name)
              }}
            />
          ) : (
            <Text style={styles.title}>{editedName}</Text>
          )}
          <Image style={styles.dishImg}  source={{ uri: editedImageUri || dishWithDetails?.image }}  />
          {editMode && (
            <TouchableOpacity style={[styles.circleButton, {padding: 0, marginTop: -25, alignSelf:"flex-end"}]} onPress={pickImage}>
              <MaterialIcons name="change-circle" size={36} color="green" /> 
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
                console.log("Gerecht verwijderen  met Id:", dishWithDetails?.id);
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
      <View style={styles.confirmRow}>
        <Entypo name="cross" size={24} color="red"/>
        <Text style={styles.text}>= onvoldoende voor {minQuantityDishes} gerechten.</Text>
      </View>
      {dishWithDetails?.ingredientDetails && editedIngredients.length > 0 ? (
        <FlatList
          data= {editedIngredients}
          keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
          renderItem={ renderIngredient}
          //renderItem={renderIngredient}
        />
  
      ) : (
        <Text style={styles.noIngredients}>Geen ingrediënten gevonden</Text>
      )}

      <Text style={styles.subTitle}>Bereiding</Text>
        <Text style={styles.description}>
          Dit is de bereiding.
        </Text>

      {/* Modal voor ingrediënt toevoegen */}
      <IngredientModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        allProducts={products || []} // typering producten of leeg 
        selectedIngredients={editedIngredients}
        onConfirm={(newSelection) => {
          setEditedIngredients(newSelection)}}
      />
      {/* Toevoegknop / Bewaar / Annuleer*/}
      {editMode ? (
        <View style={styles.circleFooterButtons}>
          {/* Opslaan (links) */}
          <TouchableOpacity 
            style={[styles.circleButton, styles.saveButton]}
            onPress={handleUpdate}
          >
            <MaterialCommunityIcons 
              name="content-save-all-outline" 
              size={28} 
              color="white" 
            />
          </TouchableOpacity>
          
          {/* Annuleren (midden) */}
          <TouchableOpacity 
            style={[styles.circleButton, styles.cancelButton]}
            onPress={handleCancel}
          >
            <MaterialIcons 
              name="cancel" 
              size={26} 
              color="white" 
            />
          </TouchableOpacity>
          
          {/* Toevoegen (rechts) */}
          <TouchableOpacity
            style={[styles.circleButton, styles.addButton]}
            onPress={() => setModalVisible(true)}
          >
            <Entypo name="add-to-list" size={22} color="white" />
          </TouchableOpacity>
        </View>
      ) :(

      <TouchableOpacity
        style={styles.bottomRightButton}
        onPress={() => 
        { setEditMode(true)  }}   
      >
        <FontAwesome6 name="pen" size={24} color="white" />
      </TouchableOpacity>
        
      )
      }

      <StatusBar style="auto" />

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
    backgroundColor: "#FCF9E6",
    borderRadius: 20,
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
    marginRight:4,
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
    fontFamily: "AppFont",
    fontWeight: 'bold',
    fontSize: 14,
  },

  title: {
    fontFamily: "AppFont",
    fontSize: 25,
    color: "#ffa500",
    marginBottom: 10,
  },
  subTitle: {
    fontFamily: "AppFont",
    fontSize: 18,
    fontStyle: "italic",
    color: "#ffa500",
    marginVertical: 10,
  },
  text:{
        fontFamily: "Appfont",
        color: "#ffa500",
        flexDirection: "row",
        justifyContent: "flex-start",
        marginLeft:10
    },
  description: {
    fontFamily: "AppFont",
    fontSize: 14,
    lineHeight: 20,
    marginRight:4,
  },
  quantityInput: { 
    fontFamily: "AppFont",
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
circleFooterButtons: {
  position: 'absolute',
  bottom: 30,
  left: 0,
  right: 0,
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  paddingHorizontal: 20,
},

circleButton: {
  width: 70,
  height: 70,
  borderRadius: 35,
  justifyContent: 'center',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.3,
  shadowRadius: 4,
  elevation: 5,
},

saveButton: {
  backgroundColor: '#4CAF50',
},

cancelButton: {
  backgroundColor: '#F44336',
},

addButton: {
  backgroundColor: '#2196F3',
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
    fontFamily: "AppFont",
    color: 'white',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },

  bottomButtonText: {
    fontFamily: "AppFont",
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  noIngredients: {
    fontFamily: "AppFont",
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
    fontFamily: "AppFont",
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
    backgroundColor: "#FAF4E3",
    color: "#ffa500",
  },
  errorTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
    backgroundColor:"#FF8A8A",
    marginBottom: 10
  },
});



{/*
  Flexibele layout met <flex-1>
  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center", width: "100%" }}>
  <Image style={[styles.itemImg, { marginRight: 8 }]} source={{ uri: item.image }} />

  {editMode && item.isNew && (
    <MaterialIcons name="fiber-new" size={28} color="yellow" style={{ marginRight: 8 }} />
  )}

  <Text style={[styles.description, { flex: 1, marginRight: 8 }]}>{item.name}</Text>

  {editMode ? (
    <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
      <AppTextInput
        style={{ flex: 1, marginRight: 8 }}
        icon={(color) => (
          <MaterialCommunityIcons name="food-variant" size={18} color={color} />
        )}
        placeholder=""
        value={String(item.requiredQuantity)}
        keyboardType="numeric"
        onChangeText={(val) => {
          const updated = editedIngredients.map((i) =>
            i.id === item.id ? { ...i, requiredQuantity: Number(val) } : i
          );
          setEditedIngredients(updated);
        }}
        onSubmitEditing={() =>
          setEditedIngredients((prev) =>
            prev.map((i) =>
              i.id === item.id ? { ...i, isNew: false } : i
            )
          )
        }
      />
      <Text style={{ minWidth: 40 }}>{item.unit}</Text>
    </View>
  ) : (
    <Text style={[styles.stockInfo, { flex: 1, textAlign: "right" }]}>
      Nodig: {item.requiredQuantity} {item.unit}
    </Text>
  )}
</View>
</flex-1>
*/}



{/*
  "Ik ben nog steeds bezig met het probleem waar Formik per ongeluk ongewilde undefined objecten toevoegt bij het bijwerken van een specifiek ingrediënt 
  in mijn ingredients array. Ik heb geprobeerd de oplossing te implementeren waarbij ik de array kopieer en het juiste ingrediënt bijwerk,
   maar er lijken nog steeds problemen te zijn met het overschrijven van de waarden.
   Kun je me helpen om de juiste manier te vinden om een specifiek ingrediënt dynamisch te updaten zonder onverwachte waarden te introduceren?"
  */}


  {/*
    
    Dat klinkt frustrerend — Formik kan soms onverwacht gedrag vertonen bij het werken met geneste arrays en objecten. Het probleem dat je beschrijft (ongewenste `undefined` objecten in je `ingredients` array) komt vaak voort uit hoe de `setFieldValue` of `handleChange` wordt aangeroepen. Laten we dit stap voor stap bekijken.

---

## 🔑 Belangrijkste oorzaken
- **Directe mutatie van de array/object**: Als je een ingrediënt direct overschrijft zonder een kopie te maken, kan Formik intern vreemde waarden toevoegen.
- **Verkeerde index of path**: Als je `setFieldValue` aanroept met een foutieve path-string (bijv. `ingredients[3].name` terwijl index 3 niet bestaat), maakt Formik een lege objectstructuur om dat pad te vullen → resultaat: `undefined` entries.
- **Gebruik van `handleChange` op dynamische velden**: Bij dynamische arrays kan `handleChange` soms niet correct werken, waardoor lege objecten ontstaan.

---

## ✅ Veilige aanpak
De juiste manier is om **altijd een nieuwe array te maken** en **het juiste ingrediënt te vervangen** met `setFieldValue`. Bijvoorbeeld:

```jsx
// Stel dat je een ingrediënt wil updaten op index i
const handleIngredientChange = (index, field, value) => {
  setFieldValue(
    "ingredients",
    values.ingredients.map((ingredient, i) =>
      i === index ? { ...ingredient, [field]: value } : ingredient
    )
  );
};
```

### Uitleg
- `values.ingredients.map(...)` → maakt een nieuwe array.
- `i === index` → alleen het juiste ingrediënt wordt aangepast.
- `{ ...ingredient, [field]: value }` → behoudt alle bestaande properties, en overschrijft enkel het veld dat je wil wijzigen.
- `setFieldValue("ingredients", nieuweArray)` → Formik krijgt een volledig geldige array zonder `undefined` entries.

---

## ⚡ Extra tips
- **Controleer je initialValues**: Zorg dat `ingredients` altijd een geldige array van objecten is, bv. `[{ name: "", amount: "" }]`. Als je `undefined` of lege arrays meegeeft, kan Formik rare dingen doen.
- **Gebruik Formik’s FieldArray helper**: Dit is speciaal gemaakt voor arrays van objecten. Bijvoorbeeld:

```jsx
<FieldArray name="ingredients">
  {({ replace }) => (
    values.ingredients.map((ingredient, index) => (
      <input
        value={ingredient.name}
        onChange={(e) =>
          replace(index, { ...ingredient, name: e.target.value })
        }
      />
    ))
  )}
</FieldArray>
```

Met `replace` vervang je netjes een object op een bepaalde index zonder dat Formik extra lege objecten toevoegt.

---

👉 Mijn advies: gebruik óf de `map`-strategie met `setFieldValue`, óf de ingebouwde `FieldArray.replace`. Beide zorgen ervoor dat je nooit onverwachte `undefined` objecten krijgt.

Wil je dat ik een **volledig werkend voorbeeld** maak met Formik + FieldArray (inclusief inputs voor ingrediënten), zodat je het direct kunt testen?
    
    */}