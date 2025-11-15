
import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useUser } from "./UserProvider"; // same folder

export default function Index() {
  const { name, role, setName, setRole } = useUser();

  const handleChangeUser = () => {
    setName("Chonggo Dev");
    setRole("React Native Builder");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>
      <Text style={styles.text}>Name: {name}</Text>
      <Text style={styles.text}>Role: {role}</Text>

      <Button title="Change User Info" onPress={handleChangeUser} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    marginBottom: 4,
  },
});
