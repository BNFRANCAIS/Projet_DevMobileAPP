import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import style from "../style/style";

export default function Accueil() {
  const router = useRouter();
  const [showTuto, setShowTuto] = useState(false);

  return (
    <ScrollView contentContainerStyle={style.container}>
      {/* Titre */}
      <Text style={style.title}>T'as la ref ?</Text>

    

      {/* Bouton vers l'onglet 3 : Sélection du mode de jeu */}
      <TouchableOpacity
        style={style.primaryButton}
        onPress={() => router.push('/(tabs)/Jeu')}
      >
        <Text style={style.primaryButtonText}>Modes de Jeu</Text>
      </TouchableOpacity>

      {/* Bouton pour afficher / masquer le tutoriel */}
      <TouchableOpacity
        style={style.secondaryButton}
        onPress={() => setShowTuto(!showTuto)}
      >
        <Text style={style.secondaryButtonText}>
          {showTuto ? 'Masquer le tutoriel' : 'Comment Jouer ?'}
        </Text>
      </TouchableOpacity>

      {/* Encadré Tuto */}
      {showTuto && (
        <View style={style.tutoBox}>
          <Text style={style.tutoTitle}>Comment jouer ?</Text>
          <Text style={style.tutoText}>
            1. Observe l'image extraite du film affichée à l'écran.{'\n'}
            2. Saisis le titre du film dans le champ prévu (les majuscules et accents sont tolérés).{'\n'}
            3. Choisis ton défi dans l'onglet Jeu :{'\n'}
            • Classique : 20 films à deviner.{'\n'}
            • Contre la montre : un maximum de refs avant la fin du chrono.{'\n'}
            • Infini : enchaîne les extraits sans limite.{'\n'}
            • Survie : 3 cœurs, chaque erreur ou Skip te coûte une vie !
          </Text>
        </View>
      )}
    </ScrollView>
  );
}