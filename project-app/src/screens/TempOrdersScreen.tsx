import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { remove } from "../store/ingrdients/slice";

const FavoritesScreen = () => {

  // Gebruik makend van Redux
  const tempOrders = useAppSelector((storeState) => storeState.tempOrders);
  const dispatch = useAppDispatch();

  return (
    <View className="flex-1">
      <FlatList
        className="flex-1"
        data={tempOrders}
        numColumns={2}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              onPress={() => {
                dispatch(remove(item.id));
              }}
              className="m-4 flex-1 p-4 bg-white shadow-lg">
              <Text className="font-bold text-xl">{item.name}</Text>

            </TouchableOpacity>
          );
        }}
      />
      {/* <Text>{JSON.stringify(favorites)}</Text> */}
    </View>
  );
};

export default FavoritesScreen;

const styles = StyleSheet.create({});