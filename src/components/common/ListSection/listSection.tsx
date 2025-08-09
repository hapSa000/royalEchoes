import React from "react";
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import { SAMPLE_STORIES } from "../../../services/storyService";
import StoryCard from "../StoryCard";
import { BoldText } from "../Typography/typography";
import { navigate } from "../../../navigations/navigationService";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux";

// Optional: theme colors
const colors = {
  background: "#fff",
  headerBg: "#fdf6e3",
  border: "#e5e7eb",
  amber: "#d97706",
  gray: "#6b7280",
};

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const ListSection: React.FC<Props> = ({ sectionHeading }) => {
  const lang = useSelector(
    (state: RootState) => state.language.currentLanguage
  );
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <BoldText text={sectionHeading} />

      <FlatList
        data={SAMPLE_STORIES}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          padding: 2,
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigate("storyDetail", { storyId: item.id })}
            activeOpacity={0.8}
            style={{ marginRight: 10, marginTop: 10 }}
          >
            <StoryCard story={item} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({});

export default ListSection;
