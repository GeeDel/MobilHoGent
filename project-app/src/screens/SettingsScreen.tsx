import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Slider from "@react-native-community/slider";
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { set } from '../store/quote/slice';

const SettingsScreen = () => {

  const dispatch = useAppDispatch();
  const minQuote = useAppSelector<number>((storeState) => storeState.minQuote.value);
  
  return (
    <View>
      <Text>Stel het minimum aantal gerechten in voor 'alarm'.</Text>
      <Text>Nu: {minQuote}</Text>
      <Slider
        value={minQuote}
        onValueChange={(minQuote) => {
          dispatch(set(minQuote))
        }}
        minimumValue={5}
        maximumValue={25}
        step={2}
      />
     </View>
  )
}

export default SettingsScreen

const styles = StyleSheet.create({})