import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function SplashScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* ภาพประกอบ */}
      <Image
        source={require("./assets/home.png")} // ใส่รูปเอง
        style={styles.image}
        resizeMode="contain"
      />

      {/* ข้อความ */}
      <Text style={styles.title}>Gets things with TODO</Text>

      {/* ปุ่ม */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Register")} // ไปหน้า Home
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FA",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: "100%",
    height: 220,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#42C9C6",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    position: "absolute",
    bottom: 40,
    width: "90%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});