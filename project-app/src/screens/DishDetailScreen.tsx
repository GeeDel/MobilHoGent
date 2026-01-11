import React, { useState , useEffect, use} from "react";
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
  setDoc,
} from "firebase/firestore";
import { deleteRemoteImage, uploadWithProgress } from '../services/imageService';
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
import { setImageAsync } from "expo-clipboard";
import { set } from "../store/quote/slice";

const detailValidationScherma = Yup.object().shape({
  name: Yup.string().min(2,"Minstens 2 karakters").required("Het gerecht moet een naam hebben."),
  ingredients: Yup.array().of(
    Yup.object({
      requiredQuantity: Yup.number().positive('Aantal moet positief zijn').required('Hoeveelheid is verplicht'),
    })
  ).min(1, 'Er moet ten minste één ingrediënt zijn'),
})

const DishDetailScreen = () => {
  const { params: { id , isEditing},
  } = useRoute<DishesStackNavProps<"dishDetail">["route"]>();
  const navigation = useNavigation<DishesStackNavProps<"dishDetail">["navigation"]>();
  const { dish: dishWithDetails, isLoading } = useDishWithDetails(id);
  const { data: products, isError } = useProductsQuery();
  const updateDishMutation = useUpdateDishMutation();
  const minQuantityDishes = useAppSelector<number>((storeState) => storeState.minQuote.value);
// modusbeheer
  const [editMode, setEditMode] = useState(isEditing || false);
  const [serverError, setServerError] = useState(false);

  // edit states
  const [editedName, setEditedName] = useState(dishWithDetails?.name);
  const [editedImageUri, setEditedImageUri] = useState(dishWithDetails?.image);
  const [editedIngredients, setEditedIngredients] = useState<IngredientDetail[]>([]);
  //  modal state
 const [modalVisible, setModalVisible] = useState(isEditing ? true : false );
 //
 // komt van dishAddScreen
//isEditing && (setModalVisible(true));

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
  const [uploadProgress, setUploadProgress] = useState(0);
  

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: "images",});    // ImagePicker.MediaTypeOptions.Images }
    if (!result.canceled) {
      setEditedImageUri(result.assets[0].uri);
    }
  };


  const handleCancel = () => {
    setEditedName(dishWithDetails?.name);
    setEditedImageUri(dishWithDetails?.image);
    setEditedIngredients(dishWithDetails?.ingredientDetails || []);
    setEditMode(false);
  };


// https://img.static-rmg.be/a/food/image/q75/w640/h400/1103362/coq-au-vin.jpg
    const [handleProcessing, setHandleProcessing ] = useState(false);

    const handleUpdate = async () => {
      setHandleProcessing(true);
      let uploadedUrl = editedImageUri;
      if(editedImageUri !== dishWithDetails?.image){
             uploadedUrl = await uploadWithProgress(
        editedImageUri!,
        "dishes",
        (p) => setUploadProgress(p),
        );   
      }

      const dishToUpdate = {
        name: editedName,
        image: uploadedUrl,
        ingredients: editedIngredients.map( (i) => ({
            ingredientId: i.id,
            quantity: i.requiredQuantity,
        }))
      };
      const docId = dishWithDetails ? dishWithDetails.id : "";
      try{
        const docRef = doc(db, `dishes`, docId);  
        await setDoc(docRef, dishToUpdate, {merge:true});
        setServerError(false);
        setEditMode(false);
      } catch (error: typeof Error | any) {
          console.log(error.message);
          setServerError(true);
      } finally{
        setHandleProcessing(false);
        setUploadProgress(0);
      };
    };


    const handleDelete = async (id: string, uri: string) => {  
      setConfirmDishDelete(false);
      setHandleProcessing(true);

      try {
        const docRef = doc(db, `dishes/${id}`);
        await deleteDoc(docRef);
        await deleteRemoteImage(uri);
        setEditedImageUri("");
        navigation.goBack();

      } catch (error) {
        console.error("Fout bij verwijderen van gerecht:", error);
        setServerError(true);
      } finally {
        setHandleProcessing(false);
      }

    };

    const { handleChange, handleBlur, handleSubmit, values, errors, touched } = useFormik({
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
        <Text style={styles.text}>Ingrediënten laden...</Text>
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
                onSwipeableOpenStartDrag= {() => {
                  setEditMode(true);
                  setModalVisible(true);
                }}
                // renderRightActions={() => (
                //   <TouchableOpacity
                //     style={styles.swipeDelete}
                //     onPress={() => setConfirmDeleteIngredientId(item.id || null)}
                //   >
                //     <Ionicons name="trash-bin-outline" size={24} color="white" />
                //   </TouchableOpacity>
                // )}
            >
            <View style={{flexDirection:"row", justifyContent:"flex-start", alignItems:"center", gap: 8}}>
              <Image style={styles.itemImg} source={{ uri: item.image }} />
              <Text style={[styles.description, {width: "25%"}]}> {item.name} </Text>

              {editMode ? (
                <View style={{flexDirection:"row", alignItems: "center", width: "45%"}}>
                  <View style={{flex: 1}}>
                    {editMode && item.isNew && (
                      <MaterialIcons name="fiber-new" size={35} color="red" />
                    )}
                    <AppTextInput
                      icon={(color) => <MaterialCommunityIcons name="food-variant" size={18} color={color}/>}
                      placeholder=""
                      value={item.requiredQuantity?.toString()}   // String(item.requiredQuantity
                      keyboardType="numeric"
                      onChangeText={(val) => {
                        const updated = editedIngredients.map(i =>
                          i.id === item.id ? { ...i, requiredQuantity: Number(val) } : i
                        );
                        setEditedIngredients(updated);
                      }}
                      onSubmitEditing={() => {
                        setEditedIngredients(prev => 
                          prev.map(i => i.id === item.id ? {...i, isNew: false} : i)
                        );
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
            <View style={styles.stockChild}>
              {/* Toon stock informatie voor dit ingredient*/}
              <Text style={styles.stockInfo}>
                    Voorraad: {( totalStock < (item.requiredQuantity * minQuantityDishes)) &&         
                <Entypo name="cross" size={24} color="red" />   }
              </Text>
              <TouchableOpacity
                onPress={() => {
                  if (tempOrders.some((f) => f.id === item.id)) {
                    dispatch(remove(item.id));
                  } else {
                    dispatch(add(item));
                  }
                }}
                // style={tempOrders.some((f) => f.id === item.id) ? styles.orderOn : styles.orderOff} 
                style={styles.orderButton}

              >
              <Feather 
                style={tempOrders.some((f) => f.id === item.id) ? styles.orderOn : styles.orderOff} 
                size={27}
                name="book-open" 
              />
            </TouchableOpacity>
            </View>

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
              />

              {/* {isConfirmingDelete && (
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
              )} */}
          {/* </TouchableOpacity> */}
        </Swipeable>
      );
  };

  return (
    <View style={styles.dishContainer}>
  
      { (serverError) && (
          <View style={styles.errorTextContainer}>
            <TouchableOpacity 
              onPress={() => setServerError(false)} 
            >
                <AntDesign name="close-square" size={24} color="white" style={{position:"absolute", right:5, top:5}} />
          </TouchableOpacity>
              <Text>Serverfout</Text>
          </View>
        )
        }
      
      { handleProcessing && (
        <View style={{position: "absolute", top: "40%", left: 0, right: 0, zIndex: 1, backgroundColor: "rgba(255, 255, 255, 0.8)", padding: 20, borderRadius: 10}}>
          <ActivityIndicator size="large" color="#ffa500"/>
      </View>
      )}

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
        <TouchableOpacity>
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
            <View>
              <Text style={styles.title}>{editedName}</Text>
            </View>
          )}
          <Image style={styles.dishImg}  source={{ uri: editedImageUri || dishWithDetails?.image }}  />
          <View style={{width: '100%', backgroundColor: 'white', borderRadius: 8, marginBottom: 8}}>
            <View style={{width: `${uploadProgress}%`, height: 8, backgroundColor: '#ffa500', borderRadius: 8}} />
          </View>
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
              style={styles.touchable}
              onPress={() => {
                console.log("Verwijderen bevestigd voor gerecht Id:", dishWithDetails?.id);
                handleDelete(dishWithDetails?.id || "", dishWithDetails?.image || "");
                //navigation.goBack();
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
      ) : (
      <View>
        <TouchableOpacity
          style={styles.bottomRightButton}
          onPress={() => 
          { setEditMode(true)  }}   
        >
          <FontAwesome6 name="pen" size={24} color="white" />
        </TouchableOpacity>
        {/* <TouchableOpacity
        style={[styles.touchable, styles.bottomLeftButton]}
          onPress= {() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Terug</Text>
        </TouchableOpacity> */}

      </View>  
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
    padding: 20,
    width:"90%",
  },
  stockChild:{
    flex:1,
    backgroundColor: "#FCF9E6",
    borderRadius: 20,
    padding: 5,
    flexDirection: "row",
    alignItems: "center",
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
    color: "#ffa500",
    marginVertical: 10,
  },
  text:{
        fontFamily: "Appfont",
        color: "#ffa500",
        flexDirection: "row",
        justifyContent: "flex-start",
        marginLeft:10,
        fontSize:14,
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
  bottomLeftButton: {
    position: "absolute",
    bottom: 22,
    left: 20,
    width: 100,
    height: 75,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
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
    fontSize: 14,
    color: '#666',
    marginTop: 2,
    marginRight: 10,
  },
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
  confirmYes: { color: "red", fontWeight: "bold" },
  confirmNo: { color: "green", fontWeight: "bold" },
  orderButton: {

    alignContent: "center",
    justifyContent: "center",
    alignItems: "center",
    height:60,
    width:60,
    borderRadius: 30,
  },
  orderOn:{ 
    backgroundColor: "#ffa500",
    color: "white",
    paddingTop:8,
     borderRadius:18,
    height:40,
    width:40,
    textAlign:"center", 
  },
  orderOff:{
    backgroundColor: "#FCF9E6",
    color: "#ffa500",
    height:40,
    width:40,
  },
  errorTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
    backgroundColor:"#FF8A8A",
    marginTop: 10, 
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
