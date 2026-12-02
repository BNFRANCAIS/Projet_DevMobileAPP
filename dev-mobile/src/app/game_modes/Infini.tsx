import {Text, View} from 'react-native';
import style from '../style/style';

export default function Infini() {
  return (
    <View style={style.main}>
      <Text style={style.Title}>Mode Infini</Text>
      <Text style={style.Title}>Vous avez choisi le mode infini, vous pouvez jouer autant que vous voulez sans limite de temps.</Text>
    </View>
  );
}