import React from "react";
import { Button, SafeAreaView, Text, View, StyleSheet } from "react-native";
import { useAuth } from "../App";

export default function PROFILE({ navigation }) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigation.reset({ index: 0, routes: [{ name: "Login" }] });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.heading}>โปรไฟล์</Text>
        <Text>อีเมล: {user?.email}</Text>
        <Button title="ออกจากระบบ" onPress={handleLogout} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  box: { gap: 10 },
  heading: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
});
