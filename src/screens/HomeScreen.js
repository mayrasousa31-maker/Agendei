import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import Header from "../components/Header";

export default function Home({ navigation }) {
  const categories = [
    { name: "Médico", icon: require("../../assets/img/cat-medico.png") },
    { name: "Dentista", icon: require("../../assets/img/dentista.png") },
    { name: "Cabeleireiro", icon: require("../../assets/img/cat-cabelo.png") },
    { name: "Personal", icon: require("../../assets/img/cat-personal.png") },
    { name: "Pet", icon: require("../../assets/img/cat-pet.png") },
    { name: "Lavacar", icon: require("../../assets/img/cat-lavacar.png") },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <Header title="Agendei" />

      <View style={{ padding: 20 }}>
        <Text style={{ marginBottom: 15, fontSize: 14 }}>
          Agende os seus serviços
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          {categories.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={{
                width: "30%",
                alignItems: "center",
                marginBottom: 25,
              }}
              onPress={() => navigation.navigate("Explore")}
            >
              <Image
                source={item.icon}
                style={{ width: 65, height: 65 }}
              />
              <Text style={{ fontSize: 12, marginTop: 5 }}>
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}