import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
    import { StatusBar } from 'expo-status-bar';


const AboutScreen = () => {
  return (
    <View>
      <Text style={styles.text}>AboutScreen</Text>
      <StatusBar style="auto" />

    </View>
  )
}

export default AboutScreen

const styles = StyleSheet.create({
  text:{
    fontFamily: "AppFont",
    fontSize: 14,
  },
})
