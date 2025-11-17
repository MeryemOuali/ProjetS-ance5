import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image } from "react-native";

export default function App() {
  const [poids, setPoids] = useState("");
  const [taille, setTaille] = useState("");
  const [imc, setImc] = useState(null);
  const [imageIMC, setImageIMC] = useState(null);
  const [categorie, setCategorie] = useState("");

  const calculerIMC = () => {
    const p = parseFloat(poids);
    const t = parseFloat(taille) / 100;

    if (!p || !t) {
      setImc("Erreur");
      setImageIMC(null);
      return;
    }

    const resultat = p / (t * t);
    const valeur = resultat.toFixed(2);
    setImc(valeur);

    // Choisir image + catégorie
    if (valeur < 18.5) {
      setCategorie("Maigreur");
      setImageIMC(require('./assets/maigre.png'));
    } else if (valeur >= 18.5 && valeur < 25) {
      setCategorie("Normale");
      setImageIMC(require('./assets/normal.png'));
    } else if (valeur >= 25 && valeur < 30) {
      setCategorie("Surpoids");
      setImageIMC(require('./assets/surpoids.png'));
    } else if (valeur >= 30 && valeur < 35) {
      setCategorie("Obésité");
      setImageIMC(require('./assets/obese.png'));
    } else {
      setCategorie("Très obèse");
      setImageIMC(require('./assets/t_obese.png'));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>IMC For II-Master BDCC 1</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Poids</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={poids}
          onChangeText={setPoids}
          placeholder="Kg"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Taille</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={taille}
          onChangeText={setTaille}
          placeholder="Cm"
        />
      </View>

      <TouchableOpacity style={styles.btn} onPress={calculerIMC}>
        <Text style={styles.btnText}>Calculer IMC</Text>
      </TouchableOpacity>

      {imc && (
        <>
          <Text style={styles.result}>Votre IMC est : {imc}</Text>
          <Text style={styles.categorie}>Catégorie : {categorie}</Text>

          {imageIMC && (
            <Image source={imageIMC} style={styles.img} />
          )}
        </>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7eefa",
    paddingTop: 60,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#3A285A",
  },
  section: {
    width: "80%",
    marginBottom: 15,
  },
  label: {
    fontSize: 18,
    marginBottom: 5,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#333",
    fontSize: 18,
    paddingVertical: 5,
    textAlign: "center",
  },
  btn: {
    backgroundColor: "#6A4CB3",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 20,
  },
  btnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  result: {
    fontSize: 20,
    marginTop: 25,
    fontWeight: "bold",
  },
  categorie: {
    fontSize: 18,
    marginTop: 5,
    marginBottom: 10,
  },
  img: {
    width: 120,
    height: 160,
    marginTop: 10,
    resizeMode: "contain",
  },
});
