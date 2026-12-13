import { View, Text } from "react-native";
import GameView from '../../components/GameView.tsx';
import {router} from "expo-router"; 
import style from "../style/style";

export default function AccueilScreen() {
  return (
    <View style={style.main}>
      <GameView />
    </View>
  );
}