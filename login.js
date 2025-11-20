import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';
import { useNavigation } from "@react-navigation/native";

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigation = useNavigation();
    const trimmedUser = username.trim();
    const trimmedPass = password.trim();

    const handleLogin = () => {
        if (!trimmedUser || !trimmedPass) {
            Alert.alert("Error", "Debes ingresar usuario y contraseña.");
            return;
        }

        if (/\d/.test(trimmedUser)) {
            Alert.alert("Error", "El usuario no debe contener números.");
            return;
        }
        if (trimmedUser === "Bryan" && trimmedPass === "brysan4991") {
            navigation.navigate("Splash"); // o "Splash", según tu ruta
        } else {
            Alert.alert("Credenciales inválidas");
        }
    };
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Iniciar Sesion</Text>
            <TextInput
                style={styles.input}
                placeholder="Usuario"
                value={username}
                onChangeText={setUsername}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <Button title="Iniciar Sesion" onPress={handleLogin} />
        </View>
    );


}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5'
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
        fontWeight: 'bold'
    },
    input: {
        width: '100%',
        padding: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
    }
})