import { Text, View, FlatList, Image, ActivityIndicator, Pressable, TextInput } from "react-native";
import {useState, useEffect} from 'react'; 
import {router} from "expo-router";
import {getMovies} from './data/api'
import MovieCard from '../components/MovieCard'

const URL = 'https://projet-devmobiledb.onrender.com';
const API = `${URL}/api/items`;
import { Redirect } from "expo-router";


export default function Index() {
  return <Redirect href="/Accueil" />;
  
}


