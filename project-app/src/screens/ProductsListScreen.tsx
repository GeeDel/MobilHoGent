import React, {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView  } from 'react-native-safe-area-context';
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import { useProductsQuery , useDishesQuery} from "../api/data";
import { useNavigation } from "@react-navigation/native";
import { DishesStackNavProps } from '../navigation/navigationTypes';
import Ionicons from '@expo/vector-icons/Ionicons';
import { deleteRemoteImage } from '../services/imageService';
import { doc, deleteDoc } from 'firebase/firestore';
import { db } from "../config/firebase";
import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';
import { AntDesign } from '@expo/vector-icons';



const ProductsListScreen = () => {

const {data: products, isProductsLoading, error: productsError} = useProductsQuery();
const {data: dishes, isDishesLoading, error: dishesError} = useDishesQuery();
  //
    
  const navigation = useNavigation<DishesStackNavProps<"productsList">["navigation"]>();
  const [serverError, setServerError] = useState<boolean>(false);
  const [serverErrorMessage, setServerErrorMessage] = useState<string>("");
  const [alertModal, setAlertModal] = useState(false);
  const [confirmDeleteIngredientId, setConfirmDeleteIngredientId] = useState<number | null>(null);

  // Loading states
  if (isProductsLoading && !products || isDishesLoading && !dishes ) return <View style={styles.center}><ActivityIndicator /></View>;
  if (productsError && !products) return <View style={styles.center}><Text>Fout bij ophalen ingrediënten</Text></View>;
  if (dishesError && !dishes) return <View style={styles.center}><Text>Fout bij ophalen gerechten</Text></View>;


  const handleDeleteProduct = async (docId: string, id : number, imagePath: string) => {
    setConfirmDeleteIngredientId( null);
    if (!docId || !imagePath) {
      console.log("Fout", "Ongeldig product of image pad.");
      setServerError(true);
      return;
    }
    // controle of product nog in gebruik is in gerechten
    const inUse = dishes?.some(dish => 
      dish.ingredients.some(ingredient => ingredient.ingredientId === id)
    );
    if (inUse) {
      setAlertModal(true);
      return;
    } 
    try {
      // Verwijder image uit storage 
      await deleteRemoteImage(imagePath);
      // Verwijder product uit Firestore
      const docRef = doc(db, `products/${docId}`);      
      await deleteDoc(docRef);
    } catch (error : typeof Error | any) {
      setServerError(true);
      setServerErrorMessage(error?.message || "Onbekende fout");

    }
  };

  return (
    <SafeAreaView style={styles.container}>
      { (serverError) && (
          <View style={styles.errorTextContainer}>
            <TouchableOpacity 
              onPress={() => setServerError(false)} 
            >
                <AntDesign name="close-square" size={24} color="white" style={{position:"absolute", right:5, top:5}} />
          </TouchableOpacity>
              <Text>Serverfout {serverErrorMessage}</Text>
          </View>
        )
        }
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem= { ({item}) => (
          <Swipeable 
            renderRightActions={() => (
            <TouchableOpacity
              style={styles.swipeDelete}
              onPress={() => {
                setConfirmDeleteIngredientId(item.id);
              }
              }
            >
              <Ionicons name="trash-bin-outline" size={24} color="white" />
            </TouchableOpacity>
         )}
          >
            <TouchableOpacity
            style={styles.itemContainer}
            onPress={() => {
              navigation.navigate("stockAdd", { productId: item.id});
            }}           
            >
             <Ionicons name="trash-bin-outline" size={24} color="white" />             
            <Image 
              style={styles.ingredientImg}
              source={{uri: item.image}}
              defaultSource={require('../../assets/images/product-placeholder.png')}
            />
            <View style={styles.textContainer}>
                <Text style={styles.title}>
                  {item.name}
                </Text>
                <Text style={styles.unit}>
                  Eenheid: {item.unit}
                </Text>
            </View>
            </TouchableOpacity>

 
            {confirmDeleteIngredientId === item.id && (
              <View style={styles.confirmBox}>
                <Text>Wil je {item.name} / categorie {item.category} verwijderen?</Text>
                <View style={styles.confirmRow}>


                  <TouchableOpacity
                    style={styles.touchable}
                    onPress={() => {
                      setConfirmDeleteIngredientId(item.id || null);
                      handleDeleteProduct(item.docId || "", item.id, item.image);
                      //navigation.goBack();
                    }}
                  >
                    <Text style={styles.buttonText}>Ja</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setConfirmDeleteIngredientId( null)}>
                    <Text style={styles.confirmNo}>Nee</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}             
          </Swipeable>
        )}
        >   // Flatlist 
        ListEmptyComponent={
          <Text style={styles.emptyText}>Geen ingrediënten beschikbaar</Text>
        }
      </FlatList>
   
      {/* Grote toevoegknop onderaan */}
      <TouchableOpacity style={styles.bottomButton} onPress={ () => navigation.navigate("productAdd" ,{productId: 3})}>
              <Text style={styles.bottomButtonText}>+</Text>
      </TouchableOpacity>

      { alertModal && (

       <Modal
        animationType="slide"
        visible={alertModal}
        transparent
        >
          <View style={styles.modalContainer}>
            <View style={styles.alertContainer}>
              <Text style={styles.title}>Opgepast</Text>
              <Text style={styles.ownText}>Dit product kan niet verwijderd worden.</Text>
              <Text style={styles.ownText}>Het is nog in gebruik in een gerecht.</Text>
              <TouchableOpacity
                style={styles.touchable}
                onPress= { () => {
                  setAlertModal(false);
                }}
              >
                  <Text style={styles.buttonText}>Verder</Text>
              </TouchableOpacity>
           </View>
          </View>

        </Modal>
      )}


      <StatusBar style="auto" />
    </SafeAreaView>
  )
}

export default ProductsListScreen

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
    alignItems: 'center',
    padding:12,
    borderRadius: 8,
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
    fontFamily: "AppFont",
    fontSize: 20,
    color: '#ffa500', 
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: "AppFont",
    fontSize: 16,
    color: '#ffa500', 
    fontWeight: 'bold',
    marginBottom: 4,
  },
  category: { 
    fontFamily: "AppFont",
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  details: {
    fontFamily: "AppFont",
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  unit: {
    fontFamily: "AppFont",
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },

  emptyText: {
    fontFamily: "AppFont",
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
    fontFamily: "AppFont",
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
    fontFamily: "AppFont",
    color: "white",
    fontSize: 40,
    fontWeight: "bold",
  },
  center: { 
    flex: 1, 
    alignItems: "center", 
    justifyContent: "center" 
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
    flexDirection: "row-reverse",
    gap: 12,
    marginTop: 5,
  },
  confirmYes: { color: "red", fontWeight: "bold" },
  confirmNo: { color: "green", fontWeight: "bold" , fontFamily: "AppFont", fontSize:16 },
  errorTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
    backgroundColor:"#FF8A8A",
    marginBottom: 10
  },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems:"center",
    
  },
  alertContainer:{
    width: "90%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    shadowColor: '#f5ecde',
    shadowOffset: { width: 25, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 10,
    borderColor: "#ffa500",
    borderWidth: 2,
    borderBottomRightRadius: 2,
  },
  ownText: {
    fontFamily: "AppFont",
    fontSize: 16,
    marginBottom: 20,
    color: "#ffa500",
  },
});