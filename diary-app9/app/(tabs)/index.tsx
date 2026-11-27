
import { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from "react-native";

import { useRouter } from "expo-router";
import { useAppDispatch, useAppSelector } from "../../src/hooks";
import { fetchDiaries, removeDiary } from "../../src/diarySlice";

export default function TabOneScreen() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { entries, loading, error } = useAppSelector(
    (state) => state.diary
  );

  useEffect(() => {
    dispatch(fetchDiaries());
  }, [dispatch]);

  // Fungsi menghapus diary
  const handleDelete = (id: number, title: string) => {
    Alert.alert(
      "Hapus Diary",
      `Apakah kamu yakin ingin menghapus "${title}"?`,
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Hapus",
          style: "destructive",
          onPress: async () => {
            try {
              await dispatch(removeDiary(id)).unwrap();
              Alert.alert("Berhasil", "Diary berhasil dihapus");
            } catch (error) {
              Alert.alert("Gagal", "Diary tidak berhasil dihapus");
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Diary Saya 📖</Text>

      <Text style={styles.subtitle}>
        Cerita dan kenangan sehari-hari
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#8B5CF6" />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Belum ada diary.
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.mood}>
                {item.mood || "📖"}
              </Text>

              <Text style={styles.cardTitle}>
                {item.title}
              </Text>

              <Text style={styles.date}>
                {item.diary_date}
              </Text>

              <Text style={styles.body}>
                {item.body}
              </Text>

              {/* Tombol Edit */}
              <TouchableOpacity
                style={styles.editButton}
                onPress={() =>
                  router.push({
                    pathname: "/edit/[id]",
                    params: { id: String(item.id) },
                  })
                }
              >
                <Text style={styles.editButtonText}>
                  ✏️ Edit Diary
                </Text>
              </TouchableOpacity>

              {/* Tombol Hapus */}
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id, item.title)}
              >
                <Text style={styles.deleteButtonText}>
                  🗑️ Hapus Diary
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#6D28D9",
  },
  subtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 6,
    marginBottom: 20,
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    elevation: 2,
  },
  mood: {
    fontSize: 24,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  date: {
    fontSize: 12,
    color: "#999",
    marginTop: 5,
    marginBottom: 10,
  },
  body: {
    fontSize: 14,
    color: "#555",
    lineHeight: 22,
  },
  editButton: {
    backgroundColor: "#EDE9FE",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },
  editButtonText: {
    color: "#6D28D9",
    fontWeight: "bold",
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: "#FEE2E2",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  deleteButtonText: {
    color: "#DC2626",
    fontWeight: "bold",
    fontSize: 14,
  },
  empty: {
    textAlign: "center",
    color: "#888",
    marginTop: 30,
  },
  error: {
    color: "red",
    textAlign: "center",
    marginTop: 20,
  },
});
