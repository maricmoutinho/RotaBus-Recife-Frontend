import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";


export default function Home({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.logoContainer}>
        <MaterialCommunityIcons
          name="bus"
          size={80}
          color="#1565C0"
        />


        <Text style={styles.subtitulo}>
          Consulte as faixas e corredores exclusivos de ônibus do Recife e visualize seu histórico de consultas.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("Corredores")}
      >
        <MaterialCommunityIcons
          name="bus-stop"
          size={24}
          color="#FFF"
        />

        <Text style={styles.textoBotao}>
          Ver Corredores
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("Historico")}
      >
        <MaterialCommunityIcons
          name="history"
          size={24}
          color="#FFF"
        />

        <Text style={styles.textoBotao}>
          Histórico
        </Text>
      </TouchableOpacity>

     
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F3F7FC",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 60,
  },



  subtitulo: {
    fontSize: 17,
    color: "#000000",
    textAlign: "center",
    lineHeight: 24,
  },

  botao: {
    width: "100%",
    height: 60,
    backgroundColor: "#1565C0",
    borderRadius: 15,

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    marginBottom: 18,

    elevation: 5,
  },

  textoBotao: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },



});