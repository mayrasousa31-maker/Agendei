import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Image, View } from "react-native";
import { COLORS } from "../styles/theme";

import Home from "../screens/HomeScreen";
import Explore from "../screens/ExploreScreen";
import Reservations from "../screens/ReservationsScreen";
import Profile from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

function TabIcon(icon, focused) {
  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        marginTop: 10,
      }}
    >
      <Image
        source={icon}
        style={{
          width: 22,
          height: 22,
          tintColor: focused ? COLORS.primary : "#bbb",
        }}
      />
    </View>
  );
}

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 70,
          borderTopWidth: 0,
          backgroundColor: "#fff",
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) =>
            TabIcon(require("../../assets/img/home.png"), focused),
        }}
      />

      <Tab.Screen
        name="Explore"
        component={Explore}
        options={{
          tabBarIcon: ({ focused }) =>
            TabIcon(require("../../assets/img/search.png"), focused),
        }}
      />

      <Tab.Screen
        name="Reservations"
        component={Reservations}
        options={{
          tabBarIcon: ({ focused }) =>
            TabIcon(require("../../assets/img/calendar.png"), focused),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ focused }) =>
            TabIcon(require("../../assets/img/user.png"), focused),
        }}
      />
    </Tab.Navigator>
  );
}