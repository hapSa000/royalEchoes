import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { BoldText } from "../components/common/Typography/typography";
import { RootStackParamList } from "../navigations/routes";

type Props = NativeStackScreenProps<RootStackParamList, "Profle">;

const ProfileScreen: React.FC<Props> = ({ route }) => {
  return (
    <View style={styles.container}>
      <BoldText text="profiel" />
    </View>
  );
};

const styles = StyleSheet.create({});

export default ProfileScreen;
