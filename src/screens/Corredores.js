import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  TextInput,
  Linking,
} from "react-native";

import * as Location from "expo-location";
import MapView, { Marker } from "react-native-maps";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import apiDadosRecife from "../services/apiDadosRecife";
import apiBackend from "../services/apiBackend";

export default function Corredores() {

  const [dados, setDados] = useState([]);
  const [dadosFiltrados, setDadosFiltrados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [localizacao, setLocalizacao] = useState(null);
  const [pesquisa, setPesquisa] = useState("");

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    try {

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Permissão necessária",
          "Precisamos acessar sua localização."
        );
        return;
      }

      const location =
        await Location.getCurrentPositionAsync({});

      setLocalizacao(location.coords);

      const response = await apiDadosRecife.get("", {
        params: {
          resource_id:
            "0fecaf92-2a7a-42d0-ab33-820075f14d7d",
          limit: 100,
        },
      });

      setDados(response.data.result.records);
      setDadosFiltrados(response.data.result.records);

    } catch (error) {

      console.log(error);

      Alert.alert(
        "Erro",
        "Não foi possível carregar os corredores."
      );

    } finally {

      setLoading(false);

    }
  }

  async function salvarHistorico(item) {

    try {

      await apiBackend.post("/historico", {

        latitude: localizacao?.latitude || 0,

        longitude: localizacao?.longitude || 0,

        nomeCorredor: item.faixa_azul,

        endereco: item.detalhe,

      });

      Alert.alert(
        "Sucesso",
        "Consulta salva no histórico!"
      );

    } catch (error) {

      console.log(error);

      Alert.alert(
        "Erro",
        "Não foi possível salvar."
      );

    }

  }

  async function abrirMapa(item) {

    try {

      const endereco = `${item.faixa_azul}, ${item.bairro}, Recife, Pernambuco`;

      const url =
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`;

      await Linking.openURL(url);

    } catch (error) {

      console.log(error);

      Alert.alert(
        "Erro",
        "Não foi possível abrir o Google Maps."
      );

    }

  }

  function pesquisar(texto) {

    setPesquisa(texto);

    if (texto === "") {

      setDadosFiltrados(dados);
      return;

    }

    const resultado = dados.filter((item) =>
      item.faixa_azul
        ?.toLowerCase()
        .includes(texto.toLowerCase())
    );

    setDadosFiltrados(resultado);

  }

  if (loading) {
    return (

      <View style={styles.loading}>

        <ActivityIndicator
          size="large"
          color="#1565C0"
        />

      </View>

    );

  }

  return (
  <View style={styles.container}>

    <Text style={styles.subtitulo}>
      Consulte as faixas e corredores exclusivos de ônibus do Recife.
    </Text>

    <Text style={styles.quantidade}>
      {dadosFiltrados.length} corredores encontrados
    </Text>

    <MapView
      style={styles.mapa}
      showsUserLocation={true}
      showsMyLocationButton={true}
      showsCompass={true}
      loadingEnabled={true}
      region={{
        latitude: localizacao?.latitude || -8.0476,
        longitude: localizacao?.longitude || -34.8770,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }}
    >

      {localizacao && (
        <Marker
          coordinate={{
            latitude: localizacao.latitude,
            longitude: localizacao.longitude,
          }}
          title="Você está aqui"
          description="Localização atual"
        />
      )}

    </MapView>

    <View style={styles.pesquisaContainer}>

      <MaterialCommunityIcons
        name="magnify"
        size={24}
        color="#777"
      />

      <TextInput
        placeholder="Pesquisar corredor..."
        style={styles.input}
        value={pesquisa}
        onChangeText={pesquisar}
      />

    </View>

    <FlatList
      data={dadosFiltrados}
      keyExtractor={(item, index) => index.toString()}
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

            <Text style={styles.nome}>
              {item.faixa_azul}
            </Text>

            <MaterialCommunityIcons
              name="open-in-new"
              size={20}
              color="#1565C0"
            />

          </View>

          <View style={styles.infoLinha}>

            <MaterialCommunityIcons
              name="map-marker"
              size={22}
              color="#1565C0"
            />

            <Text style={styles.info}>
              Bairro
            </Text>

          </View>

          <Text style={styles.valor}>
            {item.bairro}
          </Text>

          <View style={styles.infoLinha}>

            <MaterialCommunityIcons
              name="road-variant"
              size={22}
              color="#1565C0"
            />

            <Text style={styles.info}>
              Trecho
            </Text>

          </View>

          <Text style={styles.valor}>
            {item.detalhe}
          </Text>

          <View style={styles.infoLinha}>

            <MaterialCommunityIcons
              name="ruler"
              size={22}
              color="#1565C0"
            />

            <Text style={styles.info}>
              Extensão
            </Text>

          </View>

          <Text style={styles.valor}>
            {item.extensão}
          </Text>

          <TouchableOpacity
            style={styles.botaoSalvar}
            onPress={(event) => {
              event.stopPropagation();
              salvarHistorico(item);
            }}
          >

            <Text style={styles.textoBotao}>
              Salvar no Histórico
            </Text>

          </TouchableOpacity>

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
    paddingHorizontal: 15,
    paddingTop: 15,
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
    marginBottom: 5,
  },

  subtitulo: {
    fontSize: 15,
    color: "#000000",
    marginBottom: 5,
  },

  quantidade: {
    fontSize: 15,
    color: "#888",
    marginBottom: 15,
    fontWeight: "600",
  },

  mapa: {
    width: "100%",
    height: 220,
    borderRadius: 15,
    marginBottom: 15,
  },

  pesquisaContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 15,
    elevation: 3,
  },

  input: {
    flex: 1,
    height: 50,
    marginLeft: 10,
    fontSize: 16,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    elevation: 4,
    overflow: "hidden",
  },

  linhaTitulo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  nome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1565C0",
    marginLeft: 4,
    flex: 1,
  },

  info: {
    fontSize: 14,
    color: "#1565C0",
    fontWeight: "bold",
    marginTop: 1,
  },

  valor: {
    fontSize: 15,
    color: "#444",
    marginTop: 2,
    lineHeight: 22,
  },

  botaoSalvar: {
    backgroundColor: "#1565C0",
    marginTop: 18,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  textoBotao: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },

 infoLinha: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 12,
   
  
},
});