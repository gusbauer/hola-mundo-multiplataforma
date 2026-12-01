import { SafeAreaView, View, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.navbar}>
        <Text style={styles.tituloNavbar}>Mi primera aplicación</Text>
      </View>

      <View style={styles.contenido}>
        <Text style={styles.texto}>Hola Mundo desde React Native</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  navbar: {
    backgroundColor: "#2196F3",
    padding: 20,
  },

  tituloNavbar: {
    color: "white",
    fontSize: 22,
  },

  contenido: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  texto: {
    fontSize: 25,
    fontWeight: "bold",
  },
});
