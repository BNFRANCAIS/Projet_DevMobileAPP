import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function Accueil() {
  const router = useRouter();
  const [showTuto, setShowTuto] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Titre */}
      <Text style={styles.title}>T'as la ref ?</Text>

      {/* Visuel principal (remplace l'URI par ton image locale dans assets/images/) */}
      <Image
        source={require('../../../assets/images/icon.png')}
        style={styles.bannerImage}
        resizeMode="contain"
      />

      {/* Bouton vers l'onglet 3 : Sélection du mode de jeu */}
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => router.push('/(tabs)/Jeu')}
      >
        <Text style={styles.primaryButtonText}>Modes de Jeu</Text>
      </TouchableOpacity>

      {/* Bouton pour afficher / masquer le tutoriel */}
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => setShowTuto(!showTuto)}
      >
        <Text style={styles.secondaryButtonText}>
          {showTuto ? 'Masquer le tutoriel' : 'Comment Jouer ?'}
        </Text>
      </TouchableOpacity>

      {/* Encadré Tuto */}
      {showTuto && (
        <View style={styles.tutoBox}>
          <Text style={styles.tutoTitle}>Comment jouer ?</Text>
          <Text style={styles.tutoText}>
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

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F5C518',
    marginBottom: 20,
    textAlign: 'center',
  },
  bannerImage: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginBottom: 28,
  },
  primaryButton: {
    width: '85%',
    backgroundColor: '#F5C518',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  primaryButtonText: {
    color: '#121212',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    width: '85%',
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: '#F5C518',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 18,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  tutoBox: {
    width: '95%',
    backgroundColor: '#6f6f6f',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  tutoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F5C518',
    marginBottom: 8,
  },
  tutoText: {
    color: '#E0E0E0',
    fontSize: 14,
    lineHeight: 21,
  },
});