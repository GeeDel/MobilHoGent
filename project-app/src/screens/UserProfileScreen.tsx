import React, {useState} from 'react';
import { getAuth, updateProfile } from "firebase/auth";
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

const fbAuth = getAuth();
const currentUser = fbAuth.currentUser;
// voorlopig vast 
const userImage = "https://cdn-icons-png.flaticon.com/512/51/51256.png";


// https://static.thenounproject.com/png/4216248-200.png
//   https://www.svgrepo.com/show/384670/account-avatar-profile-user.svg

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

    const [isUpdateError, setIsUpdateError] = useState(false);
  
  const handleUpdate = async () => {
    if(currentUser)
    {
        console.log("aangemeld", currentUser.email);
          console.log(currentUser?.photoURL);

          try {
            await updateProfile(currentUser,
              {
                photoURL: userImage,
              }
            )
    
          } catch (error) {
            setIsUpdateError(true);
            console.log(error);
          }

    }
              

  }

  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Profiel</Text>
      <Text style={styles.subTitle}>Aangemeld met: {currentUser?.email}</Text>
      <View style={styles.userContainer}>
        <Text style={styles.firstCol}>Gebruikersnaam</Text> (&&currentUser ? <Text style={styles.dimmed}>{currentUser?.displayName}</Text> : <Text> </Text> )
        <Text style={styles.firstCol}>Email geverifieerd?</Text> (&&currentUser ? <Text style={styles.dimmed}>{currentUser?.emailVerified}</Text> : <Text></Text> )
      </View>
        { isUpdateError &&  (
          <View style={styles.errorTextContainer} >
            <Text style={styles.errorText}>Fout bij het aanmaken.</Text>
          </View>
        )
        }
      <TouchableOpacity
        style={styles.touchable}
        onPress={() =>
            { handleUpdate() }
        }
      >
        <Text style={styles.buttonText}>Werk bij</Text>
      </TouchableOpacity>
      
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
    errorTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    height : 50,
  },
    errorText: {
    color: "red",
    marginTop: 4,
    fontSize: 12,
    textAlign: "left",
  },

})




{/*
  // later in je code
await updateProfile(auth.currentUser!, { photoURL: "https://..." });
await auth.currentUser?.reload();
console.log(auth.currentUser?.photoURL);
  
  */}

{/*
  
  import { getAuth, updateProfile } from "firebase/auth";

const auth = getAuth();
const currentUser = auth.currentUser;

if (currentUser) {
  try {
    await updateProfile(currentUser, {
      photoURL: userImage,
    });
  } catch (error) {
    setIsUpdateError(true);
    console.log(error);
  }
} else {
  console.log("Geen gebruiker ingelogd");
}


  
*/}



{/*
  
  
  import { getAuth, onAuthStateChanged, updateProfile } from "firebase/auth";

const auth = getAuth();

onAuthStateChanged(auth, async (user) => {
  if (user) {
    try {
      await updateProfile(user, {
        photoURL: userImage,
      });
    } catch (error) {
      setIsUpdateError(true);
      console.log(error);
    }
  }
});

  
  
  
  */}