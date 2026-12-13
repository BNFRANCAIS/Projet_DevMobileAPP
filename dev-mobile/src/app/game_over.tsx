import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import style from '../app/style/style';

export default function GameOver() {
  const router = useRouter();
  // 1. On récupère le paramètre "mode" (avec 'Classique' par défaut par sécurité)
  const { score = '0', total = '0', mode = 'classique' } = useLocalSearchParams<{
    score?: string;
    total?: string;
    mode?: string;
  }>();
  
  const [record, setRecord] = useState(Number(score));

  useEffect(() => {
    const gererRecord = async () => {
      //Permet aussi de séparer les records par mode
      const cleRecord = `record_${mode.toLowerCase()}`;
      const ancienRecord = await AsyncStorage.getItem(cleRecord);
      const meilleur = Math.max(Number(score), Number(ancienRecord || 0));
      await AsyncStorage.setItem(cleRecord, String(meilleur));
      setRecord(meilleur);
    };
    gererRecord();
  }, [score, mode]);

  return (
    <View style={style.page}>
      <Text style={style.titre}>GAME OVER</Text>

      <View style={style.carte}>
        <Text style={style.label}>Score</Text>
        <Text style={style.score}>{score} / {total}</Text>
        <Text style={style.record}>Meilleur score : {record}</Text>
      </View>

      <View style={style.ligneBoutons}>
        <TouchableOpacity
          style={style.boutonRejouer}
          // 2. Redirection dynamique vers le bon fichier dans game_modes
          onPress={() => router.replace(`/game_modes/${mode}` as any)}
        >
          <Text style={style.texteNoir}>Rejouer</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={style.boutonAccueil}
          onPress={() => router.replace('/(tabs)/Accueil')}
        >
          <Text style={style.texteBlanc}>Accueil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}