import React, { useEffect } from "react";
import { View, Image } from "react-native";
import { COLORS } from "../styles/theme";

export default function Splash({ navigation }) {
  useEffect(() => {
    setTimeout(() => navigation.replace("Login"), 2000);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.primary, justifyContent: "center", alignItems: "center" }}>
      <Image source={require("../../assets/img/logo.png")} style={{ width: 140, height: 140 }} />
    </View>
  );
}