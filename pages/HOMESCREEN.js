import React from "react";
import { SafeAreaView, Text, View, StyleSheet } from "react-native";
import { useAuth } from "../App";

export default function HOMESCREEN() {
  const { user } = useAuth();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.heading}>ยินดีต้อนรับ</Text>
        <Text>{user?.email}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  heading: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
});
