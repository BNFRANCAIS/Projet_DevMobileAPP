import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { getMovies } from "../data/api";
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

export default function contreLaMontre() {
  const [questions, setQuestions] = useState<Movie[] | null>(null);
  const [index, setindex] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");

  const [duree, setDuree] = useState(0);
  const [temps, setTemps] = useState(0);

  useEffect(() => {
    async function charger() {
      const data = await getMovies();
      const random = [...data].sort(() => Math.random() - 0.5);
      setQuestions(random.slice(0, NB_QUESTIONS));
    }

    charger();
  }, []);

  useEffect(() => {
    if (duree === 0 || !questions || index >= questions.length) return;

    if (temps <= 0) {
      setMessage(`Time's over, c'était; ${questions[index].name}`);
      setAnswer("");
      if (index + 1 >= questions.length) {
        router.replace({
          pathname: "/game_over",
          params: { score, total: questions.length, mode: "contreLaMontre" },
        });
      } else {
        setindex(index + 1);
        setTemps(duree);
      }
      return;
    }

    const timer = setTimeout(() => setTemps(temps - 1), 1000);
    return () => clearTimeout(timer);
  }, [temps, duree, index, questions]);

  function choisir(secondes: number) {
    setDuree(secondes);
    setTemps(secondes);
  }

  if (!questions) {
    return (
      <ActivityIndicator size="large" color="#7C3AED" style={style.centre} />
    );
  }

  if (duree === 0) {
    return (
      <View style={style.main}>
        <Text style={style.Title}>Contre la montre</Text>
        <Text style={style.texteStandard}>
          Combien de secondes par question ?
        </Text>

        <Pressable style={style.card} onPress={() => choisir(25)}>
          <Text style={style.texteBlanc}>25 S</Text>
        </Pressable>

        <Pressable style={style.card} onPress={() => choisir(30)}>
          <Text style={style.texteBlanc}>30 S</Text>
        </Pressable>

        <Pressable style={style.card} onPress={() => choisir(35)}>
          <Text style={style.texteBlanc}>35 S</Text>
        </Pressable>
      </View>
    );
  }

  if (index >= questions.length) {
    return null;
  }

  const movie = questions[index];

  function valider() {
    if (!questions) return;

    const estCorrect =
      answer.trim().toLowerCase() === movie.name.toLocaleLowerCase();
    const nouveauScore = estCorrect ? score + 1 : score;

    if (estCorrect) {
      setScore(nouveauScore);
      setMessage("t'es en fire! ");
    } else {
      setMessage(`peut faire mieux, c'etait : ${movie.name}`);
    }
    setAnswer("");

    if (index + 1 >= questions.length) {
      router.replace({
        pathname: "/game_over",
        params: {
          score: nouveauScore,
          total: questions.length,
          mode: "contreLaMontre",
        },
      });
    } else {
      setindex(index + 1);
      setTemps(duree);
    }
  }

  return (
    <View style={style.main}>
      <Text
        style={[style.texteHaut, { color: temps <= 5 ? "#F43F5E" : "#06B6D4" }]}
      >
        Temps restant : {temps} s
      </Text>
      <Text style={style.Title}> Contre la montre </Text>
      <Text style={style.texteAccent}>
        {" "}
        {index + 1}/{questions.length} . score : {score}
      </Text>

      <Image
        key={movie.id}
        source={{ uri: `${URL}${movie.imageUrl}` }}
        style={style.Image}
      />

      <TextInput
        style={style.input}
        placeholder="tapez le nom"
        placeholderTextColor="#94A3B8"
        value={answer}
        onChangeText={setAnswer}
      />

      <Pressable style={style.boutonValider} onPress={valider}>
        <Text style={style.texteBoutonBlanc}>Valider</Text>
      </Pressable>
      <Pressable
        style={[style.boutonFinir, { flex: 0, width: "100%" }]}
        onPress={() =>
          router.replace({
            pathname: "/game_over",
            params: { score, total: 20, mode: "contreLaMontre" },
          })
        }
      >
        <Text style={style.texteBoutonBlanc}>Finir la tentative</Text>
      </Pressable>

      <Text style={style.texteStandard}> {message}</Text>
    </View>
  );
}