import React from "react";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import styles from "../styles/establishmentStyles";

export default function Establishment({ route, navigation }) {
  const item = route?.params?.item;

  if (!item) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Erro ao carregar estabelecimento</Text>
      </View>
    );
  }

  const services = [
    { id: 1, name: "Consulta", price: "R$ 100,00" },
    { id: 2, name: "Exame", price: "R$ 80,00" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Image source={item.image} style={styles.image} />

      <View style={styles.content}>
        <Text style={{
          fontSize: 12,
          color: "#999",
          marginBottom: 10,
        }}>
          Clínica Médica São Remo
        </Text>

        <Text style={{
          fontSize: 12,
          color: "#717f7f",
          marginBottom: 15,
        }}>
          {item.address}
        </Text>

        {services.map((service) => (
          <View key={service.id} style={styles.service}>
            <Text>{service.name}</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                navigation.navigate("Booking", {
                  service,
                  clinic: item,
                })
              }
            >
              <Text style={{ color: "#fff" }}>Agendar</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}