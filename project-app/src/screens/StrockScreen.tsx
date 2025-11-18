import React, {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView  } from 'react-native-safe-area-context';
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import { useStockWithDetails } from '../../api/data';
import { useNavigation } from "@react-navigation/native";
import { DishesTabNavProps } from '../navigation/navigationTypes';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

const StockScreen = () => {
  const { stock, isLoading, error } = useStockWithDetails();
    
  const navigation = useNavigation<DishesTabNavProps<"ingredientenList">["navigation"]>();
  const [confirmDeleteIngredientId, setConfirmDeleteIngredientId] = useState<number | null>(null);

  if (isLoading && !stock) return <View style={styles.center}><ActivityIndicator /></View>;
  if (error && !stock) return <View style={styles.center}><Text>Fout bij ophalen voorraad</Text></View>;

  // datum weergave
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('nl-BE'); // DD/MM/YYYY format
  };

  // Helper functie voor stock status
  const getStockStatus = (quantity: number, minStock: number) => {
    if (quantity < minStock) return { color: 'red', text: 'OP' };
    if (quantity < minStock * 2) return { color: 'orange', text: 'BIJNA OP' };
    return { color: 'green', text: 'IN VOORRAAD' };
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={stock}
        keyExtractor={(item) => item.id.toString()}
        renderItem= { ({item}) => {
          const stockStatus = getStockStatus(item.quantity, item.minStock);
          
          return (
            <Swipeable 
              renderRightActions={() => (
                <TouchableOpacity
                  style={styles.swipeDelete}
                  onPress={() => setConfirmDeleteIngredientId(item.id)}
                >
                  <Ionicons name="trash-bin-outline" size={24} color="white" />
                </TouchableOpacity>
              )}
            >
              <TouchableOpacity
                style={styles.itemContainer}
                onPress={() => {
                  console.log("Geduwd op ", item);
                }}           
              >
                <View style={styles.headerRow}>
                  <Image 
                    style={styles.ingredientImg}
                    source={{ uri: item.ingredient.image }}
                    defaultSource={require('../../assets/ingredient-placeholder.png')}
                  />
                  <View style={styles.textContainer}>
                    <Text style={styles.title}>
                      {item.ingredient.name}
                    </Text>
                    <View style={styles.quantityRow}>
                      <Text style={styles.quantity}>.
                        {item.quantity} {item.unit}
                      </Text>
                      <View style={[styles.stockStatus, { backgroundColor: stockStatus.color }]}>
                        <Text style={styles.stockStatusText}>{stockStatus.text}</Text>
                      </View>
                    </View>
                    <Text style={styles.category}>
                      {item.ingredient.category}
                    </Text>
                    <Text style={styles.expiryDate}>
                      Vervaldatum: {formatDate(item.expiryDate)}
                    </Text>
                    <Text style={styles.minStock}>
                      Minimum voorraad: {item.minStock} {item.unit}
                    </Text>
                  </View>
                </View>

                {confirmDeleteIngredientId === item.id && (
                  <View style={styles.confirmBox}>
                    <Text>Wil je {item.ingredient.name} verwijderen?</Text>
                    <View style={styles.confirmRow}>
                      <TouchableOpacity
                        onPress={() => {
                          setConfirmDeleteIngredientId(null);
                          // Hier zou je de delete logica toevoegen
                        }}
                      >
                        <Text style={styles.confirmYes}>Ja</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => setConfirmDeleteIngredientId(null)}>
                        <Text style={styles.confirmNo}>Nee</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}             
              </TouchableOpacity>
            </Swipeable>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Geen voorraad beschikbaar</Text>
        }
      />
   
      {/* Grote toevoegknop onderaan */}
      <TouchableOpacity style={styles.bottomButton} onPress={() => console.log("Toevoeg knop geklikt")}>
        <Text style={styles.bottomButtonText}>+</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </SafeAreaView>
  )
}

export default StockScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
  },
  itemContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#4CAF50', // Groen voor voorraad
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 16,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  quantityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  quantity: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  stockStatus: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  stockStatusText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  category: {
    fontSize: 14,
    color: '#888',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  expiryDate: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  minStock: {
    fontSize: 12,
    color: '#999',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 50,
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
  confirmNo: { color: "green", fontWeight: "bold" },
});