import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import apiBackend from "../services/apiBackend";

export default function Historico() {
  const [historico, setHistorico] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarHistorico();
  }, []);

  async function carregarHistorico() {
    try {
      const response = await apiBackend.get("/historico");
      setHistorico(response.data);
    } catch (error) {
      console.log(error);
      alert("Erro ao carregar o histórico.");
    } finally {
      setLoading(false);
    }
  }

  function formatarData(data) {
    if (!data) return "Data indisponível";

    const novaData = new Date(data);

    return (
      novaData.toLocaleDateString("pt-BR") +
      " às " +
      novaData.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  }

  async function abrirMapa(item) {
    try {
      const endereco = `${item.nomeCorredor}, Recife, Pernambuco`;

      const url =
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`;

      await Linking.openURL(url);
    } catch (error) {
      console.log(error);
      alert("Não foi possível abrir o Google Maps.");
    }
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#1565C0" />
      </View>
    );
  }

  if (historico.length === 0) {
    return (
      <View style={styles.loading}>
        <MaterialCommunityIcons
          name="history"
          size={70}
          color="#1565C0"
        />

        <Text style={styles.semDados}>
          Nenhuma consulta realizada.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.subtitulo}>
        {historico.length} consultas realizadas
      </Text>

      <FlatList
        data={historico}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}

        renderItem={({ item }) => (

          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => abrirMapa(item)}
          >

            <View style={styles.linhaTitulo}>

              <MaterialCommunityIcons
                name="bus-stop"
                size={24}
                color="#1565C0"
              />

              <Text style={styles.titulo}>
                {item.nomeCorredor}
              </Text>

              <MaterialCommunityIcons
                name="open-in-new"
                size={22}
                color="#1565C0"
              />

            </View>

            <View style={styles.infoLinha}>
              <MaterialCommunityIcons
                name="road-variant"
                size={22}
                color="#1565C0"
              />

              <Text style={styles.texto}>
                Trecho
              </Text>
            </View>

            <Text style={styles.valor}>
              {item.endereco}
            </Text>

            <View style={styles.infoLinha}>
              <MaterialCommunityIcons
                name="map-marker"
                size={22}
                color="#1565C0"
              />

              <Text style={styles.texto}>
                Localização registrada
              </Text>
            </View>

            <Text style={styles.valor}>
              Latitude: {item.latitude}
            </Text>

            <Text style={styles.valor}>
              Longitude: {item.longitude}
            </Text>

            <View style={styles.infoLinha}>
              <MaterialCommunityIcons
                name="calendar-month"
                size={22}
                color="#1565C0"
              />

              <Text style={styles.data}>
                {formatarData(item.dataConsulta)}
              </Text>
            </View>

          </TouchableOpacity>

        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F3F7FC",
    padding: 15,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F7FC",
  },

  tituloTela: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 15,
  },

  subtitulo: {
    fontSize: 15,
    color: "#666",
    marginBottom: 20,
  },

  semDados: {
    marginTop: 20,
    fontSize: 18,
    color: "#666",
    textAlign: "center",
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    elevation: 4,
  },

  linhaTitulo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1565C0",
    marginLeft: 4,
    flex: 1,
  },

  texto: {
    marginTop: 2,
    fontWeight: "bold",
    color: "#444",
  },

  valor: {
    marginTop: 3,
    color: "#666",
    lineHeight: 22,
  },

  data: {
    marginTop: 2,
    color: "#1565C0",
    fontWeight: "bold",
  },

  infoLinha: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 6,
  },

  abrirMapa: {
    marginTop: 12,
    textAlign: "center",
    color: "#1565C0",
    fontSize: 12,
    fontStyle: "italic",
  },

});