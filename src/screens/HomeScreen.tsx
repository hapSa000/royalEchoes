import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import ListSection from "../components/common/ListSection/listSection";
import Header from "../components/common/Header/header";
import AppButton from "../components/common/AppButton/appButton";
import { useDispatch, useSelector } from "react-redux";
import { RootState, toggleLanguage } from "../redux";
import { TEXT_CONSTANTS } from "../constants/textConstants";

const colors = {
  background: "#fff",
};

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const HomeScreen: React.FC<Props> = () => {
  const dispatch = useDispatch();
  const lang = useSelector(
    (state: RootState) => state.language.currentLanguage
  );
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Header heading={"Sand of times"} />

        <AppButton
          title={`Switch to ${lang === "en" ? "Hindi" : "English"}`}
          onPress={() => dispatch(toggleLanguage())}
        />
        <ListSection sectionHeading={TEXT_CONSTANTS.home.trending[lang]} />
        <ListSection sectionHeading={TEXT_CONSTANTS.home.oldIsGold[lang]} />
        <ListSection sectionHeading={TEXT_CONSTANTS.home.popular[lang]} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 20, // spacing at bottom
  },
});

export default HomeScreen;
