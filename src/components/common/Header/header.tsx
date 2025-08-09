import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

// Optional: theme colors
const colors = {
  background: "#fff",
  headerBg: "#fdf6e3",
  border: "#e5e7eb",
  amber: "#d97706",
  gray: "#6b7280",
};

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const Header: React.FC<Props> = ({ navigation, heading }) => {
  return (
    <View style={styles.homeHeader}>
      <Text style={styles.appTitle}>{heading}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  homeHeader: {
    padding: 16,
    backgroundColor: colors.headerBg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  appTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.amber,
  },
});

export default Header;
