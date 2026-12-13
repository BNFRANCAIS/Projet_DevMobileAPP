import { Text, View, FlatList, Image, ActivityIndicator, Pressable, TextInput} from "react-native";
import {useState, useEffect} from 'react'; 
import {router} from "expo-router";
import { getMovies } from '../data/api';
import MovieCard from '../../components/MovieCard';
import style from "../style/style";

const URL = 'https://projet-devmobiledb.onrender.com';
const API = `${URL}/api/items`;

export default function AccueilScreen() {
  
 const [movies, setMovies] = useState (null); // catalogue
 const [search, setSearch] = useState("");
 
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
     return <ActivityIndicator size= "large" color="#7C3AED" style={style.centre}/>
   }
 
   const filter = movies.filter((item) =>
   item.name.toLowerCase().includes(search.toLowerCase())
 );
 
   return (
     <View style={style.ecran}>
       <TextInput 
       style={[style.input, { marginBottom: 14 }]}
       placeholder="Rechercher un movie ou une TV Show"
       placeholderTextColor="#94A3B8"
       value={search}
       onChangeText={setSearch}
       />
       <FlatList
         data={filter}
         keyExtractor={(item, index) => String(item.id || index )}
         
         ListHeaderComponent = {
           <View style={{ marginBottom: 12 }}>
             <Text style={style.texteAccent}>{movies.length} programmes disponibles </Text>
           </View>
         }
         renderItem={({item})=> (
           <Pressable onPress = {() => router.push(`/movie/${item.id}`)}>
             <MovieCard title= {item.name} image={`${URL}${item.imageUrl}`} tag={item.tag} description={item.description}/>
           </Pressable>
         )} 
       />
     </View>
   );
}