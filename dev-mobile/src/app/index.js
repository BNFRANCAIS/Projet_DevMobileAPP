import { Text, View, FlatList, Image, ActivityIndicator, Pressable } from "react-native";
import {useState, useEffect} from 'react'; 
import {router} from "expo-router";
import {getMovies} from './data/api'
import MovieCard from '../components/MovieCard'

const URL = 'https://projet-devmobiledb.onrender.com';
const API = `${URL}/api/items`;

export default function Index() {

  const [movies, setMovies] = useState (null); // catalogue
  // const [loading, setLoading]= useState(true) //true tant que API na pas repondu


  useEffect (() => {
    async function charger () {
      try {
        const reponse = await fetch (API);
        const data = await reponse.json();
        console.log("1", data[0]);
        setMovies (data);

      } catch (error){
        console.error ("Erreur api", error);
      }
    }

    charger ();

  },[]);

  if (!movies){
    return <ActivityIndicator size= "large" style={{flex:1}}/>
  }


  return (
    <View style={{flex:1}}>
      <FlatList
        data={movies}
        keyExtractor={(item) => String(item.id || index )}
        
        ListHeaderComponent = {
          <View>
            <Text>{movies.length} programmes disponibles </Text>
          </View>
        }
        renderItem={({item})=> (
          <Pressable
            onPress = {() => {
              console.log("film cliqué", item.title);
             // faire router ici 
            }}
            >
              <MovieCard title= {item.name} image={`${URL}${item.imageUrl}`} tag={item.tag} description={item.description}/>
            </Pressable>
        )} 
        
      
      
      
      />
      
    </View>
  
);
}

