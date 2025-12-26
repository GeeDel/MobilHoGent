import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from "react-native";
import AppTextInput from "./AppTextInput";
import { Product , IngredientDetail} from "../api/dataTypes";
import Feather from '@expo/vector-icons/Feather';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type IngredientModalProps = {
  visible: boolean;
  onClose: () => void;
  allProducts: Product[];
  selectedIngredients: IngredientDetail[];
  onConfirm: (newSelection: IngredientDetail[]) => void;
};

const IngredientModal = ({
  visible,
  onClose,
  allProducts,
  selectedIngredients,
  onConfirm,
}: IngredientModalProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(true);
  const [tempSelection, setTempSelection] = useState<IngredientDetail[]>(selectedIngredients);

  useEffect(() => {
    if (visible) {
      setTempSelection([...selectedIngredients]);
    }
  }, [visible, selectedIngredients]);

  const toggleProduct = (product: Product) => {
    if (tempSelection.some(i => i.id === product.id)) {
      setTempSelection(tempSelection.filter(i => i.id !== product.id));
    } else {
     // Voeg toe als nieuw ingredient
      const newIngredient: IngredientDetail = {
        ...product, 
        requiredQuantity: 1, // default
        requiredUnit: product.unit,
        isNew: true, 
        stock: [], 
      };
      setTempSelection([...tempSelection, newIngredient]);
    }
  };

  const filteredProducts = allProducts.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  ).filter(p =>
    showAll ? true : !tempSelection.some(i => i.id === p.id)
  );

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.modalContainer}>
        <Text style={styles.subTitle}>Ingrediënt toevoegen of weglaten</Text>

{/* <TextInput
//          style={styles.searchInput}
//          placeholder="Zoek ingrediënt..."
//          value={searchQuery}
//          onChangeText={setSearchQuery}
//        /> */}

        <AppTextInput
          icon={(color) => <Feather name="search" size={18} color={color} /> }
          placeholder="Zoek product voor ingrediënt..."
          value={searchQuery}

          onChangeText={setSearchQuery}
        />


        <TouchableOpacity onPress={() => setShowAll(!showAll)}>
          <Text style={styles.toggleText}>
            {showAll 
                ? <MaterialIcons name="deselect" size={24} color="#ffa500" /> 
                : <Feather name="list" size={24} color="#ffa500" />
            }
          </Text>
        </TouchableOpacity>

        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.itemContainer,
                tempSelection.some(i => i.id === item.id) && styles.selectedItem
              ]}
              onPress={() => toggleProduct(item)}
            >
              <Image style={styles.itemImg} source={{ uri: item.image }} />
              <Text style={styles.description}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />

        <View style={styles.confirmRow}>
          <TouchableOpacity
              style={styles.touchable}
              onPress={() => { onConfirm(tempSelection); onClose(); }}>
            <Text style={styles.confirmYes}>Klaar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.confirmNo}>Annuleer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default IngredientModal;

const styles = StyleSheet.create({
  modalContainer: { flex: 1, backgroundColor: "white", padding: 20 , width: "100%"},
  subTitle: {     fontFamily: "AppFont", fontSize: 18, fontStyle: "italic", color: "#ffa500", marginVertical: 10 },
  searchInput: {     fontFamily: "AppFont",borderWidth: 1, borderColor: "#ccc", padding: 8, marginBottom: 10 },
  toggleText: {     fontFamily: "AppFont", color: "#ffa500", marginBottom: 10 },
  itemContainer: { flexDirection: "row", alignItems: "center", padding: 10, marginBottom: 8 },
  selectedItem: { backgroundColor: "#ffe5b4", borderRadius: 8 },
  itemImg: { width: 40, height: 40, borderRadius: 10, marginRight: 10 },
  description: {     fontFamily: "AppFont",fontSize: 14 },
  confirmRow: { flexDirection: "row", gap: 12, marginTop: 20 },
  confirmYes: {     fontFamily: "AppFont", color: "white", fontWeight: "bold" },
  confirmNo: {     fontFamily: "AppFont",color: "red", fontWeight: "bold" , fontSize:18},
  touchable: {  backgroundColor: "#ffa500", paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8,  },
});
