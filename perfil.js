import React, { useState } from "react";
import { View, Text, StyleSheet, Image, Button, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "@react-navigation/native";

const imagenPorDefecto = require("./assets/perfil.png");

export default function Perfil() {
  const navigation = useNavigation(); // ✅ AHORA SÍ, DENTRO DEL COMPONENTE

  const [fotoPerfil, setFotoPerfil] = useState(imagenPorDefecto);

  const routerPeliculas = () => {
    navigation.navigate("Peliculas");
  };

  const elegirDeGaleria = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permiso requerido", "Necesito acceso.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setFotoPerfil({ uri: result.assets[0].uri });
    }
  };

  const tomarFoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permiso requerido",
        "Necesito acceso a la cámara para tomar una foto."
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 1,
    });

    if (!result.canceled) {
      setFotoPerfil({ uri: result.assets[0].uri });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>

      <Image source={fotoPerfil} style={styles.avatar} />

      <View style={styles.buttonsContainer}>
        <Button title="Tomar foto" onPress={tomarFoto} />
      </View>

      <View style={styles.buttonsContainer}>
        <Button title="Elegir de galería" onPress={elegirDeGaleria} />
      </View>

      <View style={styles.buttonsContainer}>
        <Button title="Guardar" onPress={routerPeliculas} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  avatar: {
    width: 180,
    height: 180,
    borderRadius: 90,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: "#999",
    backgroundColor: "#ddd",
  },
  buttonsContainer: {
    width: "70%",
    marginVertical: 5,
  },
});
