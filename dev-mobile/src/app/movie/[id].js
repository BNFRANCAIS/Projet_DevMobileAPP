import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Text, ScrollView } from "react-native";
import style from "../style/style";

const URL = 'https://projet-devmobiledb.onrender.com';
const API = `${URL}/api/items`;

export default function cardInfo() {
    const { id } = useLocalSearchParams();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        async function charger() {
            const reponse = await fetch(API);
            const data = await reponse.json();
            setMovie(data.find((f) => String(f.id) === id))
        }
        charger();
    }, [id]);

    if (!movie) {
        return <ActivityIndicator size="large" color="#7C3AED" style={style.centre} />
    }

    return (
        <ScrollView 
            style={{ flex: 1, backgroundColor: "#0F0F13" }} 
            contentContainerStyle={[style.container, { gap: 25 }]}
        >
            <Text style={style.title}> {movie.title}</Text>
            <Image
                source={{uri : `${URL}${movie.imageUrl}`}}
                style={[style.Image, { width: 200, height: 300 }]} />

            <Text style={style.Title}> {movie.name}</Text>
            <Text style={style.texteAccent}>{movie.tag}</Text>
            <Text style={style.texteStandard}>{movie.description}</Text>
        </ScrollView>
    );
}