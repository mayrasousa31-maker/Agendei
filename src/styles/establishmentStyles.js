import { StyleSheet } from "react-native";
import { COLORS, SIZES } from "./theme";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  image: {
    width: "100%",
    height: 200,
  },

  content: {
    padding: SIZES.padding,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },

  service: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 10,
    borderRadius: 10,
  },
});