import React from "react";
import { View, Text } from "react-native";
import { COLORS, SIZES } from "../styles/theme";

export default function Profile() {
  return (
    <View style={{ flex: 1, padding: SIZES.padding, backgroundColor: COLORS.white }}>

      <Text style={{ fontWeight: "600", marginBottom: 10 }}>Meu Perfil</Text>

      <Text style={{ color: COLORS.dark }}>Nome</Text>
      <Text>João Lucas</Text>

      <Text style={{ color: COLORS.dark, marginTop: 10 }}>Email</Text>
      <Text>email@email.com</Text>

    </View>
  );
}