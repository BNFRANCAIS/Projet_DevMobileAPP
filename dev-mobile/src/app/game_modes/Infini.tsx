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

  const [movies, setMovies] = useState<Movie[] | null>(null);
  const [answer, setAnswer] = useState("");
  const [index, setindex] = useState(0);
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<Movie[]>([]);
  const [score, setScore] = useState(0);
  const [currentMovie, setCurrentMovie] = useState<Movie | null>(null);

  useEffect(() => {
    async function charger() {
      try {
        const data = await getMovies();
        setMovies(data);
        if (data && data.length > 0) {
          tirerFilmAleatoire(data);
        }
      } catch (error) {
        console.error("Erreur api", error);
      }
    }

    charger();
  }, []);

  const tirerFilmAleatoire = (catalogueActuel = movies) => {
    if (!catalogueActuel) return;

    let availableMovies = catalogueActuel.filter(
      (movie) => !history.some((h) => h.id === movie.id),
    );

    if (availableMovies.length === 0) {
      setHistory([]);
      availableMovies = catalogueActuel;
    }

    const randomIndex = Math.floor(Math.random() * availableMovies.length);
    const selected = availableMovies[randomIndex];

    setHistory((prev) => [...prev, selected]);
    setCurrentMovie(selected);
  };
  function valider() {
    if (
      answer.trim().toLowerCase() === currentMovie?.name.toLocaleLowerCase()
    ) {
      setScore(score + 1);
      setMessage("t'es en fire! ");
    } else {
      setMessage(`peut faire mieux, c'etait : ${currentMovie?.name}`);
    }
    setAnswer("");
    setindex(index + 1);
    tirerFilmAleatoire();
  }

  // 2. Placé ici (dans le composant, pas dans la fonction de tirage)
  if (!currentMovie) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <View style={style.main}>
      <Text style={style.Title}>Mode Infini</Text>
      <Text>Score : {score}</Text>
      <Text>{currentMovie.name}</Text>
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
      <Pressable onPress={valider}>
        <Text>Valider</Text>
      </Pressable>
    </View>
  );
}
