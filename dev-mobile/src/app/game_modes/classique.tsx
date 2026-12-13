import {router} from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, Text, TextInput, View } from "react-native";
import {getMovies} from "../data/api";
import style from "../style/style";

const URL = "https://projet-devmobiledb.onrender.com";
const NB_QUESTIONS = 20;

interface Movie {
  id: string;
  name: string;
  imageUrl: string;
  tag: string;
  description?: string;
}

export default function classique (){
    const [questions, setQuestions] = useState <Movie [] | null>(null);
    const [index, setindex] = useState (0);
    const [score, setScore] = useState (0);
    const [answer, setAnswer] = useState ("");
    const [message, setMessage] = useState ("");

    useEffect (()=> {
        async function charger () {
            const data = await getMovies();
            const random = [...data].sort(() => Math.random ()-0.5);
            setQuestions (random.slice (0, NB_QUESTIONS)); 
        }
        charger();
    }, []); 
        
   if (!questions){
    return <ActivityIndicator size = "large" color="#7C3AED" style = {style.centre}/>
   }

   if (index >= questions.length){
    return (
        <View style={style.main}>
        <Text style = {style.Title }> Game Over </Text>
            <Text style={style.texteStandard}>score : {score} / {questions.length}</Text>
        </View>
    );
   }

   const movie = questions [index];

   function valider () {
    if (answer.trim(). toLowerCase() === movie.name.toLocaleLowerCase()) {
        setScore (score+1);
        setMessage ("t'es en fire! "); 
    }else { 
            setMessage (`peut faire mieux, c'etait : ${movie.name}`);
        } setAnswer ("");
        setindex(index+1);
    }
    return (
        <View style = {style.main}>
            
            <Text style = {style.Title}> Mode Classique </Text>
            <Text style={style.texteAccent}> {index + 1}/{questions.length} . score : {score}</Text>

            <Image 
            key= {movie.id}
            source = {{ uri: `${URL}${movie.imageUrl}` }}
            style= {style.Image}
            />

            <TextInput
                style={style.input}
                placeholder= "tapez le nom"
                placeholderTextColor="#94A3B8"
                value = {answer}
                onChangeText = {setAnswer}
            />

            <Pressable style={style.boutonValider} onPress = {valider}>
                <Text style={style.texteBoutonBlanc}>Valider</Text>
            </Pressable>
            <Pressable
              style={[style.boutonFinir, { flex: 0, width: "100%" }]}
              onPress={() =>
                router.replace({
                  pathname: "/game_over",
                  params: { score, total:20 ,mode: "classique" },
                })
              }
            >
              <Text style={style.texteBoutonBlanc}>Finir la tentative</Text>
            </Pressable>

            <Text style={style.texteStandard}> {message}</Text>
        </View>
    )
}