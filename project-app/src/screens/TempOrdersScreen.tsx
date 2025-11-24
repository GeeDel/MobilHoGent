import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
} from "react-native";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { remove } from "../store/ingrdients/slice";
import { useNavigation } from "@react-navigation/native";
import { DishesStackNavProps } from "../navigation/navigationTypes";
import {StockItem} from "../api/dataTypes";

const TempOrdersScreen = () => {

  // Gebruik makend van Redux
  const tempOrders = useAppSelector((storeState) => storeState.tempOrders);
  const dispatch = useAppDispatch();
  const navigation = useNavigation<DishesStackNavProps<"tempOrders">["navigation"]>();

  return (
      <FlatList
        style={styles.container}
        data={tempOrders}
        numColumns={2}
        renderItem={({ item }) => {
          return (
            <View
              style={styles.item}
            >
            <TouchableOpacity
              style={styles.itemContent}
              onPress={() => {
                console.log("navigating to stockAdd");
                navigation.navigate("stockAdd", { productId : item.id });
                dispatch(remove(item.id));
              }}
              onLongPress={() =>
                dispatch(remove(item.id))
              }
            >
              <Image source={{ uri: item.image }} style={styles.itemImg} />
              <Text style={styles.itemText} >{item.name}</Text>
            </TouchableOpacity>
          </View>
          );
        }}
      />
  );
};

export default TempOrdersScreen;

const styles = StyleSheet.create({
  container: {
    flex:1,
    padding: 10,
  },
  item: {
    flex: 1,
    margin: 8,
    borderRadius: 10,
    backgroundColor: 'white',
    shadowColor: '#ffa500',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
    // vaste hoogte zodat het zichtbaar is
    minHeight: 80,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  itemImg: {
    width: 40,
    height: 40,
    borderRadius: 15,
    marginRight: 10,
  },
  itemText: {
    fontWeight: 'bold',
    textAlign: 'left',
  },
});
