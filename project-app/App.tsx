import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import "./global.css";
import {mockDishes} from "./api/dishes.mock";

const gerechten = mockDishes;

export default function App() {
  return (
    //<View style={styles.container}>
    <SafeAreaProvider>
    <SafeAreaView className="flex-1 items-center justify-center bg-white">
      <FlatList
        data={mockDishes}
        renderItem= { ({item}) => (
        <View>
        <Image 
          style={styles.imageStyle}
          source={{uri: item.fotoBestandsnaam}}
          />
          
        <Text className="text-xl font-bold text-blue-500" key={item.id}>

          Gerecht: {item.gerechtNaam}!

        </Text>
        <Text className="text-xl font-bold text-blue-500" key={"foto"+item.id}>

          Foto: {item.fotoBestandsnaam}
          
        </Text>

        </View>


        )}
      >
      </FlatList>

      <StatusBar style="auto" />
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageStyle: {
    width: '65%',
    height: '65%',
  }
});
