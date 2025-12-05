import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const RegisterScreen = () => {
  return (
    <View>
      <Text style={styles.title}>RegisterScreen</Text>
    </View>
  )
}

export default RegisterScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems:"center",
    gap: 20,
  },
  inputContainer:{
    width:"80%",
    gap:20
  },
  inputTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
    borderWidth: 1,
    borderColor: "#ffa500",
    borderRadius: 8,
    width: "60%",
  },
  title: {
    fontSize: 25,
    color: "#ffa500",
    marginBottom: 10,
  },
  ownText: {
    fontSize: 24,
    marginBottom: 20,
    color: "#ffa500",
  },
  touchable: {
    backgroundColor: "#ffa500",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
  },
  iconStyle: {
    marginHorizontal: 10,
    color: "#ffa500",
  },
});


