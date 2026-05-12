import { StatusBar } from "expo-status-bar";
import { useState } from "react";

import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";

const SENAI_RED = "#FF0000";
const SENAI_DARK_GRAY = "#333333";
const SENAI_MEDIUM_GRAY = "#666666";
const SENAI_LIGHT_GRAY = "#CCCCCC";
const WHITE = "#FFFFFF";

export default function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function handleLogin() {
    if (!email || !senha) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    Alert.alert("Sucesso", "Login realizado com sucesso!");
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.card}>
        <Text style={styles.title}>Login</Text>

        <Text style={styles.subtitle}>Acesse sua conta</Text>

        <Text style={styles.label}>Email</Text>

        <TextInput
          style={styles.input}
          placeholder="seu.email@gmail.com"
          placeholderTextColor={SENAI_MEDIUM_GRAY}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Senha</Text>

        <TextInput
          style={styles.input}
          placeholder="********"
          placeholderTextColor={SENAI_MEDIUM_GRAY}
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <TouchableOpacity>
          <Text style={styles.forgotPassword}>
            Esqueceu a senha?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
        >
          <Text style={styles.loginButtonText}>ENTRAR</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SENAI_DARK_GRAY,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#444444",
    borderRadius: 12,
    padding: 20,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: WHITE,
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: SENAI_LIGHT_GRAY,
    textAlign: "center",
    marginBottom: 24,
  },

  label: {
    fontSize: 16,
    color: WHITE,
    marginBottom: 8,
  },

  input: {
    width: "100%",
    height: 50,
    backgroundColor: SENAI_DARK_GRAY,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: SENAI_MEDIUM_GRAY,
    color: WHITE,
  },

  forgotPassword: {
    fontSize: 14,
    color: SENAI_RED,
    textAlign: "right",
    marginBottom: 24,
  },

  loginButton: {
    width: "100%",
    height: 50,
    backgroundColor: SENAI_RED,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  loginButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: WHITE,
  },
});