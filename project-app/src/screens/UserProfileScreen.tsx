import React from 'react';
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { signOut} from "firebase/auth";
import { auth } from "../config/firebase";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView  } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native'; 
import { DishesStackNavProps } from '../navigation/navigationTypes';


const currentUser = getAuth().currentUser;

const handleLogout = async () => {
    try {
      await signOut(auth);
      // De auth state change wordt automatisch afgehandeld door App.tsx
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };


const UserProfileScreen = () => {

  const navigation = useNavigation<DishesStackNavProps<"dishesList">["navigation"]>();

  const register =  () => navigation.navigate("register");

  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Profiel</Text>
      <Text style={styles.subTitle}>Aangemeld met: {currentUser?.email}</Text>

      <View style={styles.userContainer}>
        <Text style={styles.firstCol}>Gebruikersnaam</Text> (&&currentUser ? <Text style={styles.dimmed}>{currentUser?.displayName}</Text> : null  )
        <Text style={styles.firstCol}>Email geverifieerd?</Text> (&&currentUser ? <Text style={styles.dimmed}>{currentUser?.emailVerified}</Text> : null  )
      </View>


      
      <TouchableOpacity
        style={styles.touchable}
        onPress={() =>
            { handleLogout() }
        }
      >
        <Text style={styles.buttonText}>Afmelden</Text>
      </TouchableOpacity>
                    <TouchableOpacity
        style={styles.touchable}
        onPress={() =>
         { register() }   
        }
      >
        <Text style={styles.buttonText}>Nieuwe gebruiker</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default UserProfileScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems:"center",
    gap: 20,
  },
  userContainer: {
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontSize: 25,
    color: "#ffa500",
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 18,
    color: "#ffa500",
    marginVertical: 10,
  },
  firstCol:{
      width: 200,

  },
  dimmed:{
    fontSize:18,
    fontStyle: "italic",
    color: "#FFDC94",
    marginVertical: 10,
  },
  dishImg: {
    width: "100%",
    height: 120,
    borderRadius: 15,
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
})