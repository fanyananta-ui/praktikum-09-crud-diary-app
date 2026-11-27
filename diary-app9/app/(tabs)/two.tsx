
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";

import { useAppDispatch } from "../../src/hooks";
import { addDiary } from "../../src/diarySlice";

export default function TabTwoScreen() {
  const dispatch = useAppDispatch();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [mood, setMood] = useState("😊");
  const [body, setBody] = useState("");

  const handleSave = async () => {
    if (!title.trim() || !date.trim() || !body.trim()) {
      Alert.alert("Perhatian", "Semua data harus diisi.");
      return;
    }

    try {
      await dispatch(
        addDiary({
          title: title,
          diary_date: date,
          body: body,
          mood: mood,
        })
      ).unwrap();

      Alert.alert("Berhasil", "Diary berhasil disimpan.");

      setTitle("");
      setDate("");
      setMood("😊");
      setBody("");
    } catch (error) {
      Alert.alert("Gagal", "Diary gagal disimpan.");
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Tambah Diary ✍️</Text>

      <Text style={styles.subtitle}>
        Ceritakan harimu hari ini
      </Text>

      <Text style={styles.label}>Judul</Text>
      <TextInput
        style={styles.input}
        placeholder="Judul diary..."
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Tanggal</Text>
      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD"
        value={date}
        onChangeText={setDate}
      />

      <Text style={styles.label}>Mood</Text>

      <View style={styles.moodRow}>
        {["😊", "😌", "🥳", "😴", "😢", "😍"].map((item) => (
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
        placeholder="Tuliskan cerita harimu di sini..."
        value={body}
        onChangeText={setBody}
        multiline={true}
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
        activeOpacity={0.8}
      >
        <Text style={styles.saveText}>Simpan Diary</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 25,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#6D28D9",
  },
  subtitle: {
    color: "#888",
    marginTop: 4,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#444",
  },
  input: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E9D5FF",
  },
  moodRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
    flexWrap: "wrap",
  },
  moodButton: {
    backgroundColor: "#FFFFFF",
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E9D5FF",
  },
  selectedMood: {
    backgroundColor: "#E9D5FF",
    borderColor: "#8B5CF6",
  },
  moodText: {
    fontSize: 22,
  },
  bodyInput: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E9D5FF",
    height: 110,
    marginBottom: 14,
  },
  saveButton: {
    backgroundColor: "#8B5CF6",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  saveText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
