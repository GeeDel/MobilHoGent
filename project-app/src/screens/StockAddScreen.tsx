import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { useRoute } from '@react-navigation/native';
import { DishesTabNavProps } from '../navigation/navigationTypes';
import ProductsListScreen from './ProductsListScreen';
import { StockDetail } from '../api/dataTypes';

const StockAddScreen = () => {

  // const { params: { product || { id: 0 } },
  // } = useRoute<DishesTabNavProps<"stockAdd">["route"]>();
  return (
    <View>
      <Text></Text>
      <Text>StockAddScreen</Text>
                    <View style={styles.confirmBox}>
                      <View style={styles.confirmRow}>
                        <TouchableOpacity
                          onPress={() => {
                            console.log("Ja geklikt");
                          }}
                        >
                          <Text style={styles.confirmYes}>Ja</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => {
                          console.log("Nee geklikt");}}>
                          <Text style={styles.confirmNo}>Nee</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
    </View>
  )
}

export default StockAddScreen

const styles = StyleSheet.create({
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

})