import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Calendar } from "react-native-calendars";

export default function AttendanceScreen() {
  const [today, setToday] = useState("");
  const [streak, setStreak] = useState(0);
  const [markedDates, setMarkedDates] = useState({});
  const [lastCheckInDate, setLastCheckInDate] = useState("");
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);

  useEffect(() => {
    const todayDate = new Date().toISOString().split("T")[0];
    setToday(todayDate);
    loadAttendance();
  }, []);

  const loadAttendance = async () => {
    const stored = await AsyncStorage.getItem("attendanceData");
    if (stored) {
      const data = JSON.parse(stored);
      setStreak(data.streak || 0);
      setMarkedDates(data.markedDates || {});
      setLastCheckInDate(data.lastCheckInDate || "");
      setXp(data.xp || 0);
      setLevel(data.level || 1);
    }
  };

  const saveAttendance = async (updatedStreak, updatedMarkedDates, newXp, newLevel) => {
    await AsyncStorage.setItem(
      "attendanceData",
      JSON.stringify({
        streak: updatedStreak,
        markedDates: updatedMarkedDates,
        lastCheckInDate: today,
        xp: newXp,
        level: newLevel,
      })
    );
  };

  const handleCheckIn = () => {
    if (lastCheckInDate === today) {
      Alert.alert("Already Checked In", "You’ve already checked in today!");
      return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    const newStreak = lastCheckInDate === yesterdayStr ? streak + 1 : 1;
    const gainedXp = 10;
    const newXp = xp + gainedXp;
    const newLevel = Math.floor(newXp / 100) + 1;

    const newMarkedDates = {
      ...markedDates,
      [today]: { selected: true, marked: true, selectedColor: "#007bff" },
    };

    setStreak(newStreak);
    setMarkedDates(newMarkedDates);
    setLastCheckInDate(today);
    setXp(newXp);
    setLevel(newLevel);
    saveAttendance(newStreak, newMarkedDates, newXp, newLevel);
    Alert.alert("Check-in Complete", `🔥 You're on a ${newStreak}-day streak! +${gainedXp} XP`);
  };

  const getBadgeText = () => {
    if (streak >= 14) return "🏆 14-Day Badge Unlocked!";
    if (streak >= 7) return "💪 7-Day Badge Unlocked!";
    if (streak >= 3) return "🌟 3-Day Badge Unlocked!";
    return "⏳ Keep going to earn badges!";
  };

  return (
    <SafeAreaView style={styles.safeArea}>
    <View style={styles.container}>
      <Text style={styles.title}>Attendance Tracker</Text>
      <Text style={styles.subtitle}>You're on a {streak}-day streak!</Text>
      <Text style={styles.xp}>XP: {xp} | Level: {level}</Text>
      <Text style={styles.badge}>{getBadgeText()}</Text>

      <Calendar
        markedDates={markedDates}
        theme={{
          selectedDayBackgroundColor: "#007bff",
          todayTextColor: "#007bff",
          arrowColor: "#007bff",
        }}
        style={styles.calendar}
      />

      <TouchableOpacity style={styles.button} onPress={handleCheckIn}>
        <Text style={styles.buttonText}>✅ Mark Today's Attendance</Text>
      </TouchableOpacity>
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#25292e", padding: 20, alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 10 },
  subtitle: { fontSize: 18, color: "#aaa", marginBottom: 10 },
  xp: { fontSize: 16, color: "#ffa726", marginBottom: 5 },
  badge: { fontSize: 16, color: "#fff", marginBottom: 20 },
  calendar: { backgroundColor: "#fff", borderRadius: 10 },
  button: {
    marginTop: 20,
    backgroundColor: "#007bff",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  safeArea: {
    flex: 1,
    backgroundColor: "#25292e", 
  },
  
});
