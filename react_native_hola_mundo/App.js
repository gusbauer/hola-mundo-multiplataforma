import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.navbar}>
        <Text style={styles.titulo}>Mi primera aplicación</Text>
      </View>

      <View style={styles.contenido}>
        <Text style={styles.texto}>Hola Mundo desde React Native</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },

  navbar: {
    backgroundColor: "blue",
    padding: 20,
  },

  titulo: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  contenido: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  texto: {
    color: "black",
    fontSize: 25,
    fontWeight: "bold",
  },
});
