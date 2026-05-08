import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Calendar } from "react-native-calendars";
import styles from "../styles/bookingStyles";
import { COLORS } from "../styles/theme";
import { addReservation } from "../data/reservationsStore";

export default function Booking({ route, navigation }) {
  const service = route?.params?.service;
  const clinic = route?.params?.clinic;

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  if (!service || !clinic) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Erro ao carregar agendamento</Text>
      </View>
    );
  }

  const times = ["09:00", "10:00", "11:00", "14:00"];

  return (
    <ScrollView style={styles.container}>
      <Text style={{ fontWeight: "600" }}>{clinic.name}</Text>
      <Text>{service.name} - {service.price}</Text>

      <Calendar
        onDayPress={(day) => setDate(day.dateString)}
        markedDates={{
          [date]: {
            selected: true,
            selectedColor: "#5cc6ba",
          },
        }}
        theme={{
          selectedDayBackgroundColor: "#5cc6ba",
          todayTextColor: "#5cc6ba",
          arrowColor: "#5cc6ba",

          textDayFontSize: 12,
          textMonthFontSize: 14,
          textDayHeaderFontSize: 11,
        }}
      />

      <View style={styles.times}>
        {times.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.time, time === t && styles.selected]}
            onPress={() => setTime(t)}
          >
            <Text style={{ color: time === t ? "#fff" : "#000" }}>
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

        <TouchableOpacity
    style={styles.button}
    onPress={() => {
      if (!date || !time) {
        alert("Selecione data e horário");
        return;
      }

      addReservation({
        service: service.name,
        clinic: clinic.name,
        date,
        time,
      });

      // 🔥 VOLTA PRA TELA DE RESERVAS CORRETAMENTE
      navigation.reset({
        index: 0,
        routes: [{ name: "Main", params: { screen: "Reservations" } }],
      });
    }}
  >
    <Text style={{ color: "#fff", textAlign: "center" }}>
      Confirmar reserva
    </Text>
  </TouchableOpacity>
    </ScrollView>
  );
}