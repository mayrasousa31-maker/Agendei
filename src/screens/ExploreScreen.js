import React from "react";
import { View, FlatList, TouchableOpacity, Image, Text } from "react-native";
import { clinics } from "../data/mock";
import styles from "../styles/exploreStyles";

export default function Explore({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={clinics}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("Establishment", { item })
            }
          >
            <Image source={item.image} style={styles.image} />
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}