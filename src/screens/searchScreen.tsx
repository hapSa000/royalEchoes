import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import { SemiBoldText } from "../components/common/Typography/typography";
import { SAMPLE_STORIES } from "../services/storyService";
import Header from "../components/common/Header/header";

type Props = NativeStackScreenProps<RootStackParamList, "Player">;

const colors = {
  background: "#fff",
  amber: "#d97706",
  gray: "#6b7280",
  buttonBg: "#fcd34d",
  buttonText: "#92400e",
  cardBg: "#f9fafb",
};

const SearchScreen: React.FC<Props> = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof SAMPLE_STORIES>([]);
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(
    null
  );

  const handleSearch = useCallback(
    (text: string) => {
      setQuery(text);

      // Clear previous debounce timer
      if (debounceTimer) clearTimeout(debounceTimer);

      // Set new debounce timer
      const newTimer = setTimeout(() => {
        if (text.trim().length > 0) {
          const filtered = SAMPLE_STORIES.filter((item) =>
            item.title.toLowerCase().includes(text.toLowerCase())
          );
          setResults(filtered);
        } else {
          setResults([]);
        }
      }, 400); // debounce delay

      setDebounceTimer(newTimer);
    },
    [debounceTimer]
  );

  const renderCard = ({ item }: { item: (typeof mockData)[0] }) => (
    <TouchableOpacity style={styles.card}>
      <Text style={styles.cardText}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.mainContainer}>
      <Header heading={"Search Story"} />
      <View style={styles.container}>
        <View style={{ marginTop: 20 }}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            placeholderTextColor={colors.gray}
            value={query}
            onChangeText={handleSearch}
          />

          {results.length > 0 ? (
            <FlatList
              data={results}
              keyExtractor={(item) => item.id}
              renderItem={renderCard}
              contentContainerStyle={styles.list}
            />
          ) : query.length > 0 ? (
            <Text style={styles.noResults}>No results found</Text>
          ) : null}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 10,
  },
  title: {
    fontSize: 22,
    marginBottom: 12,
  },
  searchInput: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: colors.cardBg,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  cardText: {
    fontSize: 16,
    color: "#111827",
  },
  noResults: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: colors.gray,
  },
});

export default SearchScreen;
