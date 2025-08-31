import React from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";

export default function RegisterScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.circle} />

      <Text style={styles.header}>ยินดีต้อนรับ</Text>
      <Text style={styles.subHeader}>กรอกข้อมูลของคุณเพื่อลงทะเบียน</Text>

      <TextInput style={styles.input} placeholder="กรอกอีเมลของคุณ" />
      <TextInput style={styles.input} placeholder="ชื่อผู้ใช้งาน" />
      <TextInput style={styles.input} placeholder="รหัสผ่าน" secureTextEntry />
      <TextInput style={styles.input} placeholder="ยืนยันรหัสผ่าน" secureTextEntry />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Dashboard")}
      >
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        คุณมีบัญชีอยู่แล้ว?{" "}
        <Text style={{ color: "#42C9C6" }} onPress={() => navigation.navigate("Login")}>
          เข้าสู่ระบบ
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
    marginTop: 100,
    textAlign: "center",
  },
  subHeader: {
    textAlign: "center",
    marginBottom: 20,
    color: "#555",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 8,
    borderRadius: 8,
    borderColor: "#ddd",
    borderWidth: 1,
  },
  button: {
    backgroundColor: "#42C9C6",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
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