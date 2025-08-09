import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import { getStoryById } from "../services/storyService";

const colors = {
  background: "#fff",
  amber: "#d97706",
  gray: "#6b7280",
  buttonBg: "#fcd34d",
  buttonText: "#92400e",
  text: "#1f2937",
};

type Props = NativeStackScreenProps<RootStackParamList, "Story">;

const StoryScreen: React.FC<Props> = ({ route, navigation }) => {
  const { storyId } = route.params;
  const story = getStoryById(storyId);

  if (!story) {
    return (
      <View style={styles.emptyContainer}>
        <Text>Story not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.storyTitle}>{story.title}</Text>
      <Text style={styles.storyMeta}>
        {story.region} • {story.duration}
      </Text>

      <Text style={styles.storyText}>{story.text}</Text>

      <TouchableOpacity
        style={styles.playButtonWrapper}
        onPress={() => navigation.navigate("Player", { storyId })}
      >
        <View style={styles.playButton}>
          <Text style={styles.playText}>Play Audio</Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background,
  },
  storyTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.amber,
    marginBottom: 4,
  },
  storyMeta: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 16,
  },
  storyText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    marginBottom: 20,
  },
  playButtonWrapper: {
    marginTop: 20,
    alignItems: "center",
  },
  playButton: {
    backgroundColor: colors.buttonBg,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  playText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.buttonText,
  },
});

export default StoryScreen;
