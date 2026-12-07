import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Text, View } from "react-native";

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
        return <ActivityIndicator size="large" style={{ flex: 1 }} />
    }

    return (
        <View style={{ flex: 1, alignItems: "center", padding: 24 }}>
            <Text > {movie.title}</Text>
            <Image
                source={{uri : `${URL}${movie.imageUrl}`}}
                style={{ width: 200, height: 300, marginRight: 12 }} />

            <Text > {movie.name}</Text>
            <Text>{movie.tag}</Text>
            <Text>{movie.description}</Text>
        </View>
    );
}