import { useEffect, useState } from "react";
import {
  Text,
  TextInput,
  View,
  Image,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { getMovies } from "../data/api";
import style from "../style/style";
import { useRouter } from "expo-router";

// 1. Indispensable pour construire le lien de l'image
const URL = "https://projet-devmobiledb.onrender.com";

export default function Infini() {
  interface Movie {
    id: string;
    name: string;
    imageUrl: string;
    tag: string;
    description?: string;
  }
  const router = useRouter();
  const [movies, setMovies] = useState<Movie[] | null>(null);
  const [answer, setAnswer] = useState("");
  const [index, setindex] = useState(0);
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [totalJoues, setTotalJoues] = useState(0);

  useEffect(() => {
    async function charger() {
      try {
        const data = await getMovies();
        const random = [...data].sort(() => Math.random() - 0.5);
        setMovies(random);
      } catch (error) {
        console.error("Erreur api", error);
      }
    }

    charger();
  }, []);

  if (!movies) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  const currentMovie = movies[index];

  function valider() {
    if (!movies) return;

    if (answer.trim().toLowerCase() === currentMovie.name.toLocaleLowerCase()) {
      setScore(score + 1);
      setMessage("t'es en fire! ");
    } else {
      setMessage(`peut faire mieux, c'etait : ${currentMovie.name}`);
    }
    setTotalJoues(totalJoues + 1);
    setAnswer("");

    if (index + 1 >= movies.length) {
      setMovies([...movies].sort(() => Math.random() - 0.5));
      setindex(0);
    } else {
      setindex(index + 1);
    }
  }

  return (
    <View style={style.main}>
      <Text style={style.Title}>Mode Infini</Text>
      <Text>Score : {score}</Text>
      <Text>{index}</Text>
      <Image
        key={currentMovie.id}
        source={{ uri: `${URL}${currentMovie.imageUrl}` }}
        style={style.Image}
        onError={(e) =>
          console.log("Erreur de chargement de l'image", e.nativeEvent.error)
        }
      />

      <TextInput
        placeholder="Tape le nom du film..."
        value={answer}
        onChangeText={setAnswer}
        style={{
          borderWidth: 1,
          padding: 8,
          marginVertical: 12,
          width: "80%",
          backgroundColor: "#fff",
        }}
      />
      <View>
        <Pressable onPress={valider}>
          <Text>Valider</Text>
        </Pressable>
        <Pressable
          onPress={() =>
            router.replace({
              pathname: "/game_over",
              params: { score, total:totalJoues, mode: "Infini" },
            })
          }
        >
          <Text>Finir la tentative</Text>
        </Pressable>
      </View>
      <Text>{message}</Text>
    </View>
  );
}
