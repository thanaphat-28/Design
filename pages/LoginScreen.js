import React from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from "react-native";

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.circle} />

      <Text style={styles.header}>ยินดีต้อนรับกลับมา</Text>

      <Image
        source={require("../assets/mom.png")}
        style={styles.image}
        resizeMode="contain"
      />

      <TextInput style={styles.input} placeholder="ชื่อผู้ใช้งาน" />
      <TextInput style={styles.input} placeholder="รหัสผ่าน" secureTextEntry />

      <TouchableOpacity>
        <Text style={styles.forgot}>ลืมรหัสผ่าน</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Dashboard")}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        คุณยังไม่มีบัญชี?{" "}
        <Text style={{ color: "#42C9C6" }} onPress={() => navigation.navigate("Register")}>
          สมัคร
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FA",
    padding: 20,
  },
  circle: {
    width: 200,
    height: 200,
    backgroundColor: "#42C9C6",
    borderRadius: 100,
    position: "absolute",
    top: -50,
    left: -50,
    opacity: 0.3,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 80,
    textAlign: "center",
  },
  image: {
    width: "80%",
    height: 180,
    alignSelf: "center",
    marginVertical: 20,
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 8,
    borderRadius: 8,
    borderColor: "#ddd",
    borderWidth: 1,
  },
  forgot: {
    color: "#42C9C6",
    textAlign: "right",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#42C9C6",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  footer: {
    textAlign: "center",
    marginTop: 20,
    color: "#333",
  },
});
