import { StyleSheet } from "react-native";
import { COLORS } from "./theme";

export default StyleSheet.create({
  container: { flex: 1, padding: 20 },
  times: { flexDirection: "row", flexWrap: "wrap", marginTop: 20 },
  time: {
    padding: 10,
    backgroundColor: COLORS.light,
    borderRadius: 10,
    margin: 5,
  },
  selected: { backgroundColor: COLORS.primary },
  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 20,
    marginTop: 20,
  },
});