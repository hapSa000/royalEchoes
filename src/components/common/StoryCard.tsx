import React from "react";
import { View, Text, Image } from "react-native";
import { SemiBoldText } from "./Typography/typography";

interface Story {
  id: string;
  title: string;
  author: string;
  image: string;
}

export default function StoryCard({ story }: { story: Story }) {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        width: 150,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 4,
        overflow: "hidden",
      }}
    >
      <Image
        source={{ uri: story.thumbnail }}
        style={{
          width: "100%",
          height: 100,
        }}
        resizeMode="cover"
      />
      <View style={{ padding: 8 }}>
        <SemiBoldText text={story.title} />
      </View>
    </View>
  );
}
