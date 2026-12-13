import React, { useEffect, useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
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
      <View style={style.centre}>
        <ActivityIndicator size="large" color="#7C3AED" />
      </View>
    );
  }

  const filmActuel = films[index];
  const cheminImage = filmActuel?.imageUrl || filmActuel?.image || '';
  const imageUri = cheminImage.startsWith('http') ? cheminImage : `${URL}${cheminImage}`;

  return (
    <View style={style.ecran}>
      <View style={style.conteneur}>
        <View style={style.haut}>
          <Text style={style.texteHaut}>{'❤️'.repeat(vies)}</Text>
          <Text style={style.texteHaut}>Score : {score}</Text>
        </View>

        <Image
          source={{ uri: imageUri }}
          style={style.image}
          resizeMode="contain"
        />

        {/* Champ texte + bouton Valider */}
        <TextInput
          style={style.input}
          placeholder="Nom du film..."
          placeholderTextColor="#94A3B8"
          value={saisie}
          onChangeText={setSaisie}
          onSubmitEditing={valider}
        />

        <TouchableOpacity style={style.boutonValider} onPress={valider}>
          <Text style={style.texteBoutonNoir}>Valider</Text>
        </TouchableOpacity>

        <View style={style.ligneBoutons}>
          <TouchableOpacity style={style.boutonFinir} onPress={() => finirPartie(score, index)}>
            <Text style={style.texteBoutonBlanc}>Finir l'essai</Text>
          </TouchableOpacity>

          <TouchableOpacity style={style.boutonSkip} onPress={passer}>
            <Text style={style.texteBoutonBlanc}>Skip (-1 ❤️)</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};