import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { getStoryById } from "../../../services/storyService";
import AppButton from "../AppButton/appButton";
import Header from "../Header/header";

type Props = NativeStackScreenProps<RootStackParamList, "Story">;

const { width } = Dimensions.get("window");

const StoryDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { storyId } = route.params;
  const story = getStoryById(storyId);
  console.log("s", story);

  if (!story) {
    return (
      <View style={styles.centered}>
        <Text>Story not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Header heading={"Detail"} />
      {/* Story Image */}
      <Image
        source={{ uri: story.thumbnail }}
        style={styles.storyImage}
        resizeMode="cover"
      />

      {/* Title & Meta */}
      <View style={styles.content}>
        <Text style={styles.title}>{story.title}</Text>
        <Text style={styles.meta}>
          {story.region} • {story.duration}
        </Text>

        {/* Description */}
        <Text style={styles.description}>{story.text}</Text>

        {/* Play Button */}
        <AppButton
          title="▶ Play Audio"
          onPress={() => navigation.navigate("Player", { storyId })}
        />
      </View>
    </ScrollView>
  );
};

export default StoryDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  storyImage: {
    width: width,
    height: 250,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827", // gray-900
    marginBottom: 6,
  },
  meta: {
    fontSize: 14,
    color: "#6b7280", // gray-500
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
    color: "#374151", // gray-700
    marginBottom: 20,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
