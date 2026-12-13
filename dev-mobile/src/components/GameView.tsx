import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import style from "../app/style/style";

export default function GameView() {
  const router = useRouter();
  return (
    <View style={style.main}>
      <Text style={style.Title}>Serez vous pret a relever le défi?</Text>
      <Text style={style.Title}>Selectionner un mode</Text>
      <View style={style.card}>
        <Pressable
          style={style.Title}
          onPress={() => router.push("/game_modes/Infini")}
        >
          <Text>Infini</Text>
        </Pressable>
      </View>

      <View style={style.card}>
        <Pressable onPress={() => router.push("/game_modes/classique")}>
          <Text>Classique</Text>
        </Pressable>
      </View>


      <View style={style.card}>
        <Pressable onPress={() => router.push("/game_modes/contreLaMontre")}>
          <Text>Contre la montre</Text>
        </Pressable>
      </View>



      <View style={style.card}>
        <Pressable
          style={style.Title}
          onPress={() => router.push("/game_modes/Infini")}
        >
          <Text>Survie</Text>
        </Pressable>
      </View>
      <View style={style.card}>
        <Pressable
          style={style.Title}
          onPress={() => router.push("/game_modes/Infini")}
        >
          <Text>Contre la montre</Text>
        </Pressable>
      </View>
    </View>
  );
}

