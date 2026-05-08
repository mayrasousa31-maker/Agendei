import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  search: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 25,
    marginBottom: 15,
    fontSize: 13,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
},

  title: { 
    fontSize: 14,
    fontWeight: "600",
  },

  address: { 
    fontSize: 12,
    color: "#717f7f",
    marginTop: 2,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  icon: {
    width: 14,
    height: 14,
    marginRight: 6,
  },

  image: {
  width: 50,
  height: 50,
  borderRadius: 10,
  marginRight: 10,
},

});

