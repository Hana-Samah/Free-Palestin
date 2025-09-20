import React from "react";
import { Text, StyleSheet, Image, ScrollView } from "react-native";


export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* العنوان */}
      <Text style={styles.header}>Free Palestine 🍉</Text>

      {/* علم فلسطين */}
      <Image
        source={require('../assets/images/palestine_flag.jpg')}
        style={styles.flag}
      />

      {/* نص عربي */}
      <Text style={styles.subtitle}>💚❤️🤍🖤</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fdf6f0", // خلفية باستيل
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#6b705c", // رمادي أخضر باستيل
  },
  flag: {
    width: 220,
    height: 130,
    resizeMode: "contain",
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 24,
    color: "#8d99ae", // رمادي باستيل
    marginBottom: 20,
  },
  dome: {
    width: 280,
    height: 180,
    resizeMode: "cover",
    borderRadius: 12,
    marginBottom: 20,
  },
  footer: {
    fontSize: 18,
    color: "#6c757d",
    textAlign: "center",
    marginTop: 10,
  },
});

