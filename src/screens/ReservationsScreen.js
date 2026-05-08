import React from "react";
import { View, Text, ScrollView } from "react-native";
import { COLORS } from "../styles/theme";
import { getReservations } from "../data/reservationsStore";

export default function Reservations() {
  const reservations = getReservations();

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#f7f7f7",
        padding: 20,
      }}
    >
      {/* SE NÃO TIVER RESERVAS */}
      {reservations.length === 0 && (
        <Text style={{ textAlign: "center", color: "#999", marginTop: 20 }}>
          Nenhuma reserva encontrada
        </Text>
      )}

      {/* LISTA DE RESERVAS */}
      {reservations.map((item, index) => (
        <View
          key={index}
          style={{
            backgroundColor: "#fff",
            padding: 15,
            borderRadius: 20,
            marginBottom: 15,
          }}
        >
          {/* SERVIÇO */}
          <Text style={{ fontWeight: "600", fontSize: 14 }}>
            {item.service}
          </Text>

          {/* CLÍNICA */}
          <Text style={{ fontSize: 12, color: "#999", marginTop: 2 }}>
            {item.clinic}
          </Text>

          {/* DATA E HORA */}
          <Text style={{ fontSize: 12, color: COLORS.dark, marginTop: 5 }}>
            {item.date} às {item.time}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}