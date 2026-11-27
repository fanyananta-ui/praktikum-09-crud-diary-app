
import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

import { useAppDispatch } from "../../src/hooks";
import { fetchDiaries, editDiary } from "../../src/diarySlice";
import { getDiaries } from "../../src/api";

export default function EditDiaryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [mood, setMood] = useState("😊");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);

  const moods = ["😊", "😌", "🥳", "😴", "😢", "❤️", "☕"];

  useEffect(() => {
    const loadDiary = async () => {
      try {
        const diaries = await getDiaries();
        const diary = diaries.find(
          (item: any) => String(item.id) === String(id)
        );

        if (!diary) {
          Alert.alert("Error", "Diary tidak ditemukan");
          router.back();
          return;
        }

        setTitle(diary.title);
        setDate(String(diary.diary_date).slice(0, 10));
        setMood(diary.mood || "😊");
        setBody(diary.body);
      } catch (error) {
        Alert.alert("Error", "Gagal mengambil data diary");
      } finally {
        setLoading(false);
      }
    };

    loadDiary();
  }, [id]);

  const handleUpdate = async () => {
    if (!title.trim() || !date.trim() || !body.trim()) {
      Alert.alert("Peringatan", "Semua data harus diisi");
      return;
    }

    try {
      await dispatch(
        editDiary({
          id: Number(id),
          data: {
            title,
            diary_date: date,
            body,
            mood,
          },
        })
      ).unwrap();

      await dispatch(fetchDiaries());

      Alert.alert("Berhasil", "Diary berhasil diperbarui!", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert("Gagal", "Diary tidak berhasil diperbarui");
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#8B5CF6" />
        <Text style={styles.loadingText}>Memuat diary...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Edit Diary ✏️</Text>
      <Text style={styles.subtitle}>Perbaiki atau ubah ceritamu</Text>

      <Text style={styles.label}>Judul Diary</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Masukkan judul diary"
      />

      <Text style={styles.label}>Tanggal</Text>
      <TextInput
        style={styles.input}
        value={date}
        onChangeText={setDate}
        placeholder="YYYY-MM-DD"
      />

      <Text style={styles.label}>Mood Hari Ini</Text>
      <View style={styles.moodContainer}>
        {moods.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.moodButton,
              mood === item && styles.selectedMood,
            ]}
            onPress={() => setMood(item)}
          >
            <Text style={styles.moodText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Isi Diary</Text>
      <TextInput
        style={styles.bodyInput}
        value={body}
        onChangeText={setBody}
        placeholder="Ceritakan kegiatanmu hari ini..."
        multiline
        textAlignVertical="top"
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleUpdate}>
        <Text style={styles.saveButtonText}>Simpan Perubahan</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
        <Text style={styles.cancelButtonText}>Batal</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
    padding: 20,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F5FF",
  },
  loadingText: {
    marginTop: 10,
    color: "#8B5CF6",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#6D28D9",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 5,
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#6D28D9",
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E9D5FF",
    fontSize: 14,
  },
  moodContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  moodButton: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E9D5FF",
  },
  selectedMood: {
    backgroundColor: "#E9D5FF",
    borderColor: "#8B5CF6",
  },
  moodText: {
    fontSize: 24,
  },
  bodyInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E9D5FF",
    fontSize: 14,
    minHeight: 180,
  },
  saveButton: {
    backgroundColor: "#8B5CF6",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 25,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  cancelButton: {
    backgroundColor: "#EDE9FE",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 30,
  },
  cancelButtonText: {
    color: "#6D28D9",
    fontWeight: "bold",
    fontSize: 16,
  },
});
