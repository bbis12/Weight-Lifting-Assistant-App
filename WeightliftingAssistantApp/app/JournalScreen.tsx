import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  SafeAreaView
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function JournalScreen() {
  const [entry, setEntry] = useState("");
  const [journal, setJournal] = useState([]);

  useEffect(() => {
    loadJournal();
  }, []);

  const loadJournal = async () => {
    const stored = await AsyncStorage.getItem("workoutJournal");
    if (stored) {
      setJournal(JSON.parse(stored));
    }
  };

  const saveJournal = async (updated) => {
    await AsyncStorage.setItem("workoutJournal", JSON.stringify(updated));
  };

  const handleAddEntry = () => {
    if (!entry.trim()) {
      Alert.alert("Empty Entry", "Please write something about your workout day.");
      return;
    }

    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      text: entry.trim(),
    };

    const updatedJournal = [newEntry, ...journal];
    setJournal(updatedJournal);
    saveJournal(updatedJournal);
    setEntry("");
  };

  const handleResetJournal = async () => {
    Alert.alert("Reset Journal", "Are you sure you want to delete all journal entries?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Yes, Reset",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem("workoutJournal");
          setJournal([]);
        },
      },
    ]);
  };

  const handleDeleteEntry = async (id) => {
    const updated = journal.filter((entry) => entry.id !== id);
    setJournal(updated);
    saveJournal(updated);
  };

  const renderItem = ({ item }) => (
    <View style={styles.journalItem}>
      <Text style={styles.journalDate}>{item.date}</Text>
      <Text style={styles.journalText}>{item.text}</Text>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteEntry(item.id)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
    <View style={styles.container}>
      <Text style={styles.title}>📝 Workout Journal</Text>
      <TextInput
        style={styles.input}
        placeholder="What did you do today? How did it feel?"
        placeholderTextColor="#555"
        value={entry}
        onChangeText={setEntry}
        multiline
      />
      <TouchableOpacity style={styles.button} onPress={handleAddEntry}>
        <Text style={styles.buttonText}>Add Entry</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.resetButton} onPress={handleResetJournal}>
        <Text style={styles.buttonText}>🗑️ Reset Journal</Text>
      </TouchableOpacity>

      <FlatList
        data={journal}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    height: 100,
    textAlignVertical: "top",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  resetButton: {
    backgroundColor: "#dc3545",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  journalItem: {
    backgroundColor: "#1c1f24",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  journalDate: {
    color: "#ffa726",
    fontWeight: "bold",
    marginBottom: 6,
  },
  journalText: {
    color: "#fff",
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: "#ff4444",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginTop: 10,
    alignSelf: "flex-start",
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#25292e", 
  },
  
});
