import {Text, View} from 'react-native';
import style from '../app/style/style';

export default function GameView() {
  return (
    <View style={style.main}>
      <Text style={style.Title}>Serez vous pret a relever le défi?</Text>
      <Text style={style.Title}>Selectionner un mode</Text>
      <View style={style.card}>
      <Text style={style.Title}>Classique</Text>
      </View>
    </View>
  );
}