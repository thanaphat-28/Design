import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function DashboardRoutine() {
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <View style={styles.circle} />
        <Image
          source={require("../assets/images.png")} // รูปกิจวัตรประจำวัน
          style={styles.profile}
        />
        <Text style={styles.username}>กิจวัตรประจำวัน</Text>
      </View>

      {/* Clock Mockup */}
      <View style={styles.clock}>
        <Text style={{ fontSize: 24 }}>🕑</Text>
      </View>

      {/* Task List */}
      <View style={styles.taskBox}>
        <Text style={styles.taskTitle}>Daily Task</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={{ fontSize: 20, color: "#42C9C6" }}>＋</Text>
        </TouchableOpacity>

        <View style={styles.taskItem}>
          <Text>✅ ตื่นนอน</Text>
        </View>
        <View style={styles.taskItem}>
          <Text>✅ ออกกำลังกาย</Text>
        </View>
        <View style={styles.taskItem}>
          <Text>✅ กินข้าว</Text>
        </View>
        <View style={styles.taskItem}>
          <Text>✅ พาลูกไปโรงเรียน</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F9FA" },
  topSection: {
    backgroundColor: "#42C9C6",
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  circle: {
    width: 150,
    height: 150,
    backgroundColor: "#fff",
    borderRadius: 75,
    position: "absolute",
    top: -50,
    left: -30,
    opacity: 0.1,
  },
  profile: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  username: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  clock: {
    marginTop: 30,
    alignItems: "center",
  },
  taskBox: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 16,
    elevation: 2,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  addButton: {
    position: "absolute",
    right: 20,
    top: 15,
  },
  taskItem: {
    marginTop: 10,
  },
});
