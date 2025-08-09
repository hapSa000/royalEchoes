import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import useAudioPlayer from "../hooks/useAudioPlayer";
import { getStoryById } from "../services/storyService";

const colors = {
  background: "#fff",
  amber: "#d97706",
  gray: "#6b7280",
  buttonBg: "#fcd34d",
  buttonText: "#92400e",
};

type Props = NativeStackScreenProps<RootStackParamList, "Player">;

const PlayerScreen: React.FC<Props> = ({ route }) => {
  const { storyId } = route.params;
  const story = getStoryById(storyId);
  const { isPlaying, togglePlay, position, duration } = useAudioPlayer(
    story?.audioUrl || ""
  );

  if (!story)
    return (
      <View style={styles.emptyContainer}>
        <Text>No story</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.playerTitle}>{story.title}</Text>
      <Text style={styles.playerMeta}>{story.region}</Text>

      <TouchableOpacity onPress={togglePlay} style={styles.playButton}>
        <Text style={styles.playText}>{isPlaying ? "Pause" : "Play"}</Text>
      </TouchableOpacity>

      <Text style={styles.timeText}>
        {Math.floor(position)} / {Math.floor(duration)} sec
      </Text>
    </View>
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
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
  playerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.amber,
    textAlign: "center",
  },
  playerMeta: {
    fontSize: 16,
    color: colors.gray,
    marginTop: 4,
  },
  playButton: {
    marginTop: 20,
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
  timeText: {
    marginTop: 16,
    fontSize: 14,
    color: colors.gray,
  },
});

export default PlayerScreen;
