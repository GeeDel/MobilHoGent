import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image
} from "react-native";
import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { remove } from "../store/ingrdients/slice";

const FavoritesScreen = () => {

  // Gebruik makend van Redux
  const tempOrders = useAppSelector((storeState) => storeState.tempOrders);
  const dispatch = useAppDispatch();

  return (
      <FlatList
        style={styles.container}
        data={tempOrders}
        numColumns={2}
        renderItem={({ item }) => {
          return (
            <View style={styles.item}>
            <TouchableOpacity
              onPress={() => {
                dispatch(remove(item.id));
              }}>
              <Image source={{ uri: item.image }} style={styles.itemImg} />
              <Text style={styles.itemText} >{item.name}</Text>
            </TouchableOpacity>
            </View>
          );
        }}
      />
  );
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  itemContanier: {
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between',},
  item: {
    padding: 10,
    flexDirection: 'row',
    flex: 1,
    margin: 5,
    borderRadius: 10,
    backgroundColor: 'white',
    shadowColor: '#ffa500',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  itemImg: {
    width: 40,
    height: 40,
    borderRadius: 15,        
    marginRight: 10,
  },
    itemText: {
      flex: 1,
      fontWeight: 'bold',
  }
});