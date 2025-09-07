import React, { useState } from "react";
import { SafeAreaView, View, Text, Switch, StyleSheet } from "react-native";

export default function SETTINGS() {
  const [enabled, setEnabled] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.text}>เปิดการตั้งค่า (mock)</Text>
        <Switch value={enabled} onValueChange={setEnabled} />
      </View>
      <Text>สถานะ: {enabled ? "เปิด" : "ปิด"}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  text: { fontSize: 16 },
});
