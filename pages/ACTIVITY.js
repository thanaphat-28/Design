import React from "react";
import { SafeAreaView, FlatList, View, Text, StyleSheet } from "react-native";

export default function ACTIVITY() {
  const activities = [
    { id: "1", title: "เช็คอินเข้าแอป" },
    { id: "2", title: "อัปเดตโปรไฟล์" },
    { id: "3", title: "เปิดการแจ้งเตือน" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.title}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  item: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
  },
});
