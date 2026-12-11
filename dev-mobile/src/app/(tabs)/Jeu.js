import { View, Text } from "react-native";
import GameView from '../../components/GameView.tsx';
import {router} from "expo-router"; 

export default function AccueilScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <GameView />
      
    </View>
  );
}
