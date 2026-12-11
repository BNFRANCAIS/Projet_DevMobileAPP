import React, { useEffect, useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import style from '../style/style';

const URL = 'https://projet-devmobiledb.onrender.com';

// Met en minuscules et enlève les accents pour comparer souplement
const nettoyer = (texte: string) =>
  texte.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

export default function ModeSurvie() {
  const router = useRouter();

  const [films, setFilms] = useState<any[]>([]);
  const [index, setIndex] = useState(0);
  const [vies, setVies] = useState(3);
  const [score, setScore] = useState(0);
  const [saisie, setSaisie] = useState('');
  const [chargement, setChargement] = useState(true);

  // 1. Récupération des films au lancement
  useEffect(() => {
    fetch(`${URL}/api/items`)
      .then((res) => res.json())
      .then((data) => {
        const melange = data.sort(() => Math.random() - 0.5);
        setFilms(melange);
        setChargement(false);
      })
      .catch(() => setChargement(false));
  }, []);

  // 2. Aller vers l'écran Game Over
  const finirPartie = (scoreFinal: number, nbFilmsJoues: number) => {
    router.replace({
      pathname: '/game_over',
      params: { 
        score: scoreFinal, 
        total: nbFilmsJoues, 
        mode: 'Survie' 
      }
    });
  };

  // 3. Passer au film suivant (ou arrêter si plus de vies / plus de films)
  const tourSuivant = (nouveauScore: number, nouvellesVies: number) => {
    const nbJoues = index + 1;
    setSaisie('');

    if (nouvellesVies <= 0 || nbJoues >= films.length) {
      finirPartie(nouveauScore, nbJoues);
    } else {
      setIndex(nbJoues);
    }
  };

  // 4. Vérifier la réponse du joueur
  const valider = () => {
    if (!saisie.trim()) return;

    const filmActuel = films[index];
    const vraiTitre = filmActuel.name || filmActuel.titre || filmActuel.title || filmActuel.nom || '';

    if (nettoyer(saisie) === nettoyer(vraiTitre)) {
      const nouveauScore = score + 1;
      setScore(nouveauScore);
      tourSuivant(nouveauScore, vies);
    } else {
      const nouvellesVies = vies - 1;
      setVies(nouvellesVies);
      tourSuivant(score, nouvellesVies);
    }
  };

  const passer = () => {
    const nouvellesVies = vies - 1;
    setVies(nouvellesVies);
    tourSuivant(score, nouvellesVies);
  };

  if (chargement) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#F5C518" />
      </View>
    );
  }

  const filmActuel = films[index];
  const cheminImage = filmActuel?.imageUrl || filmActuel?.image || '';
  const imageUri = cheminImage.startsWith('http') ? cheminImage : `${URL}${cheminImage}`;

  return (
    <View style={styles.ecran}>
      <View style={styles.conteneur}>
        {/* Haut : Cœurs et Score */}
        <View style={styles.haut}>
          <Text style={styles.texteHaut}>{'❤️'.repeat(vies)}</Text>
          <Text style={styles.texteHaut}>Score : {score}</Text>
        </View>

        {/* Image du film au format 16:9 sans rognage */}
        <Image
          source={{ uri: imageUri }}
          style={styles.image}
          resizeMode="contain"
        />

        {/* Champ texte + bouton Valider */}
        <TextInput
          style={styles.input}
          placeholder="Nom du film..."
          value={saisie}
          onChangeText={setSaisie}
          onSubmitEditing={valider}
        />

        <TouchableOpacity style={styles.boutonValider} onPress={valider}>
          <Text style={styles.texteBoutonNoir}>Valider</Text>
        </TouchableOpacity>

        {/* Boutons Finir l'essai et Skip */}
        <View style={styles.ligneBoutons}>
          <TouchableOpacity style={styles.boutonFinir} onPress={() => finirPartie(score, index)}>
            <Text style={styles.texteBoutonBlanc}>Finir l'essai</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.boutonSkip} onPress={passer}>
            <Text style={styles.texteBoutonBlanc}>Skip (-1 ❤️)</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: '#FFF', justifyContent: 'center', padding: 20 },
  conteneur: { width: '100%', maxWidth: 500, alignSelf: 'center', gap: 15 },
  centre: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  haut: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  texteHaut: { fontSize: 20, fontWeight: 'bold' },
  image: { width: '100%', aspectRatio: 16 / 9, borderRadius: 12, backgroundColor: '#111' },
  input: { borderWidth: 1, borderColor: '#CCC', borderRadius: 10, padding: 14, fontSize: 16 },
  boutonValider: { backgroundColor: '#F5C518', padding: 14, borderRadius: 10, alignItems: 'center' },
  ligneBoutons: { flexDirection: 'row', gap: 10 },
  boutonFinir: { flex: 1, backgroundColor: '#D32F2F', padding: 14, borderRadius: 10, alignItems: 'center' },
  boutonSkip: { flex: 1, backgroundColor: '#333', padding: 14, borderRadius: 10, alignItems: 'center' },
  texteBoutonNoir: { fontWeight: 'bold', fontSize: 16, color: '#000' },
  texteBoutonBlanc: { fontWeight: 'bold', fontSize: 15, color: '#FFF' },
});