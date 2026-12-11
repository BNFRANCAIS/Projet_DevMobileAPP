import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
    <View style={styles.page}>
      <Text style={styles.titre}>GAME OVER</Text>

      <View style={styles.carte}>
        <Text style={styles.label}>Score</Text>
        <Text style={styles.score}>{score} / {total}</Text>
        <Text style={styles.record}>Meilleur score : {record}</Text>
      </View>

      <View style={styles.ligneBoutons}>
        <TouchableOpacity
          style={styles.boutonRejouer}
          // 2. Redirection dynamique vers le bon fichier dans game_modes
          onPress={() => router.replace(`/game_modes/${mode}` as any)}
        >
          <Text style={styles.texteNoir}>Rejouer</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.boutonAccueil}
          onPress={() => router.replace('/(tabs)/Accueil')}
        >
          <Text style={styles.texteBlanc}>Accueil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', padding: 24, gap: 25 },
  titre: { fontSize: 36, fontWeight: 'bold', color: '#D32F2F' },
  carte: { width: '85%', padding: 24, borderRadius: 14, backgroundColor: '#F5F5F5', alignItems: 'center', gap: 8 },
  label: { fontSize: 18, color: '#555' },
  score: { fontSize: 34, fontWeight: 'bold', color: '#000' },
  record: { fontSize: 15, color: '#666' },
  ligneBoutons: { flexDirection: 'row', width: '85%', gap: 12 },
  boutonRejouer: { flex: 1, backgroundColor: '#F5C518', padding: 15, borderRadius: 10, alignItems: 'center' },
  boutonAccueil: { flex: 1, backgroundColor: '#222', padding: 15, borderRadius: 10, alignItems: 'center' },
  texteNoir: { fontWeight: 'bold', fontSize: 16, color: '#000' },
  texteBlanc: { fontWeight: 'bold', fontSize: 16, color: '#FFF' },
});