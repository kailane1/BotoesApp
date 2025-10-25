import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  TouchableNativeFeedback,
  Alert,
  Image,
  Platform,
} from "react-native";

export default function TabOneScreen() {
  // Funções de alerta
  const apertarHighlight = () => Alert.alert("Highlight", "Você apertou o botão Highlight!");
  const apertarOpacity = () => Alert.alert("Opacity", "Você apertou o botão Opacity!");
  const apertarNative = () => Alert.alert("Native", "Você apertou o botão NativeFeedback!");

  const segurarHighlight = () => Alert.alert("Highlight", "Segurou o botão Highlight!");
  const segurarOpacity = () => Alert.alert("Opacity", "Segurou o botão Opacity!");
  const segurarNative = () => Alert.alert("Native", "Segurou o botão NativeFeedback!");

  return (
    <View style={styles.container}>
      {/* Botão 1 - Highlight */}
      <TouchableHighlight
        style={styles.botao1}
        underlayColor="#0056b3"
        onPress={apertarHighlight}
        onLongPress={segurarHighlight}
      >
        <Text style={styles.textoBotao}>Highlight</Text>
      </TouchableHighlight>

      {/* Botão 2 - Opacity */}
      <TouchableOpacity
        style={styles.botao2}
        activeOpacity={0.7}
        onPress={apertarOpacity}
        onLongPress={segurarOpacity}
      >
        <View style={styles.botaoConteudo}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/1828/1828859.png" }}
            style={styles.icone}
          />
          <Text style={styles.textoBotao2}>Curtir</Text>
        </View>
      </TouchableOpacity>

      {/* Botão 3 - NativeFeedback */}
      {Platform.OS === "android" ? (
        <TouchableNativeFeedback
          onPress={apertarNative}
          onLongPress={segurarNative}
          background={TouchableNativeFeedback.Ripple("#ccc", false)}
        >
          <View style={styles.botao3}>
            <Text style={styles.textoBotao}>NativeFeedback</Text>
          </View>
        </TouchableNativeFeedback>
      ) : (
        <TouchableOpacity
          style={styles.botao3}
          onPress={apertarNative}
          onLongPress={segurarNative}
          activeOpacity={0.6}
        >
          <Text style={styles.textoBotao}>NativeFeedback (iOS)</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f5",
    gap: 15,
  },

  botao1: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 6,
  },

  botao2: {
    backgroundColor: "#ff7b00",
    padding: 12,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  botao3: {
    backgroundColor: "#28a745",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
  },

  botaoConteudo: {
    flexDirection: "row",
    alignItems: "center",
  },

  icone: {
    width: 20,
    height: 20,
    marginRight: 8,
  },

  textoBotao: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
  },

  textoBotao2: {
    color: "#fff",
    fontSize: 16,
  },
});
