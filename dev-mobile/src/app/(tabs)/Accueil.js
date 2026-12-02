import { Text, View, FlatList, Image, ActivityIndicator, Pressable } from "react-native";
import {useState, useEffect} from 'react'; 
import {router} from "expo-router";
import { getMovies } from '../data/api';
import MovieCard from '../../components/MovieCard';

export default function Accueil() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Accueil</Text>
    </View>
  );
  
}
