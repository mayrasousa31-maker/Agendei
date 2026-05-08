import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { COLORS } from "../styles/theme";

export default function Header({ title, back, navigation }) {
  return (
    <View
      style={{
        height: 60,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
        borderBottomWidth: 0.5,
        borderColor: "#eee",
      }}
    >
      {back && (
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            position: "absolute",
            left: 20,
          }}
        >
          <Text style={{ fontSize: 18 }}>←</Text>
        </TouchableOpacity>
      )}

      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: COLORS.primary,
        }}
      >
        {title}
      </Text>
    </View>
  );
}