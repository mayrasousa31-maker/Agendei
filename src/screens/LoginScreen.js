import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { COLORS } from "../styles/theme";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // validação simples (pode melhorar depois)
    if (!email || !password) {
      alert("Preencha email e senha");
      return;
    }

    navigation.replace("Main");
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        padding: 20,
      }}
    >
      {/* LOGO */}
      <Image
        source={require("../../assets/img/logo4.png")}
        style={{
          width: 200,
          height: 200,
          alignSelf: "center",
          marginBottom: 30,
          resizeMode: "contain",
        }}
      />

      {/* TÍTULO */}
      <Text
        style={{
          fontSize: 18,
          fontWeight: "600",
          textAlign: "center",
          marginBottom: 20,
          color: COLORS.primary,
        }}
      >
        Bem-vindo
      </Text>

      {/* INPUT EMAIL */}
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{
          backgroundColor: "#f2f2f2",
          padding: 12,
          borderRadius: 12,
          marginBottom: 10,
          fontSize: 12,
        }}
      />

      {/* INPUT SENHA */}
      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{
          backgroundColor: "#f2f2f2",
          padding: 12,
          borderRadius: 12,
          marginBottom: 20,
          fontSize: 12,
        }}
      />

      {/* BOTÃO */}
      <TouchableOpacity
        onPress={handleLogin}
        style={{
          backgroundColor: COLORS.primary,
          padding: 15,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            color: "#fff",
            textAlign: "center",
            fontWeight: "600",
          }}
        >
          Entrar
        </Text>
      </TouchableOpacity>
    </View>
  );
}