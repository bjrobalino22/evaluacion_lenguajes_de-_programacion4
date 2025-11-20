import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ImageBackground } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Splash() {
  const navigation = useNavigation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 0.1;

        if (next >= 1) {
          clearInterval(interval);
          navigation.replace("Perfil");
          return 1;
        }

        return next;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [navigation]);

  return (
    <ImageBackground
      source={require("./assets/fondo1.jpg")} 
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Bienvenido</Text>

        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
        </View>

        <Text style={styles.percentText}>{Math.round(progress * 100)}%</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,                 
  },
  overlay: {
    flex: 1,                  
    justifyContent: "center", 
    alignItems: "center",     
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#fff",
  },
  progressContainer: {
    width: "80%",
    height: 12,
    backgroundColor: "rgba(32, 97, 211, 0.3)",
    borderRadius: 6,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#000000ff",
  },
  percentText: {
    marginTop: 10,
    fontSize: 16,
    color: "#fff",
  },
});
