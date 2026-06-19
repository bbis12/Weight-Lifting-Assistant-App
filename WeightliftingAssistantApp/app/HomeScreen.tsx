import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, FlatList } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { Dimensions, SafeAreaView } from "react-native";
import { LogBox } from 'react-native';
LogBox.ignoreAllLogs(true);

const screenWidth = Dimensions.get("window").width;

export default function HomeScreen() {
  const [weight, setWeight] = useState("");
  const [muscleMass, setMuscleMass] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [records, setRecords] = useState({
    weight: [70, 72, 74],
    muscleMass: [30, 31, 32],
    bodyFat: [20, 19, 18],
  });
  const [activityLog, setActivityLog] = useState([
    { id: "1", message: "Logged weight: 74kg" },
    { id: "2", message: "Updated muscle mass: 32%" },
  ]);

  const addRecord = () => {
    const newLog = [
      { id: Date.now().toString(), message: `Logged weight: ${weight}kg` },
      { id: Date.now().toString() + 1, message: `Updated muscle mass: ${muscleMass}%` },
    ];

    setRecords({
      weight: [...records.weight, parseFloat(weight)],
      muscleMass: [...records.muscleMass, parseFloat(muscleMass)],
      bodyFat: [...records.bodyFat, parseFloat(bodyFat)],
    });
    setActivityLog([...newLog, ...activityLog]);
    setWeight("");
    setMuscleMass("");
    setBodyFat("");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
    <ScrollView style={styles.container}>
      <View style={styles.quickStatsContainer}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Weight</Text>
          <Text style={styles.cardValue}>{records.weight.slice(-1)[0]}kg</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Muscle Mass</Text>
          <Text style={styles.cardValue}>{records.muscleMass.slice(-1)[0]}%</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Body Fat</Text>
          <Text style={styles.cardValue}>{records.bodyFat.slice(-1)[0]}%</Text>
        </View>
      </View>

      <Text style={styles.graphTitle}>Weight Progress</Text>
      <LineChart
        data={{
          labels: Array.from({ length: records.weight.length }, (_, i) => i + 1),
          datasets: [{ data: records.weight }],
        }}
        width={screenWidth - 32}
        height={220}
        yAxisSuffix="kg"
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
      />

      <Text style={styles.sectionTitle}>Recent Activity</Text>
      <FlatList
        data={activityLog}
        renderItem={({ item }) => <Text style={styles.activityLog}>{item.message}</Text>}
        keyExtractor={(item) => item.id}
      />

      <View style={styles.tipsSection}>
        <Text style={styles.tipsTitle}>Today's Tip</Text>
        <Text style={styles.tipsText}>
          "Consistency is key! Stick to your plan and results will come."
        </Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Weight (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="Muscle Mass (%)" value={muscleMass} onChangeText={setMuscleMass} keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="Body Fat (%)" value={bodyFat} onChangeText={setBodyFat} keyboardType="numeric" />
        <TouchableOpacity style={styles.button} onPress={addRecord}>
          <Text style={styles.buttonText}>Add Record</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </SafeAreaView>
  );
  
}

const chartConfig = {
  backgroundGradientFrom: "#25292e",
  backgroundGradientTo: "#1c1f24",
  color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  style: { borderRadius: 16 },
  propsForDots: { r: "6", strokeWidth: "2", stroke: "#ffa726" },
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#25292e", padding: 16 },
  quickStatsContainer: { flexDirection: "row", justifyContent: "space-around", marginVertical: 20 },
  card: { backgroundColor: "#1c1f24", padding: 16, borderRadius: 12, alignItems: "center" },
  cardTitle: { color: "#aaa", fontSize: 14 },
  cardValue: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  graphTitle: { fontSize: 20, color: "#fff", fontWeight: "bold", marginVertical: 10, textAlign: "center" },
  chart: { marginVertical: 8, borderRadius: 16 },
  sectionTitle: { fontSize: 20, color: "#fff", fontWeight: "bold", marginVertical: 10 },
  activityLog: { color: "#ccc", fontSize: 16, marginVertical: 4 },
  tipsSection: { backgroundColor: "#1c1f24", padding: 16, borderRadius: 12, marginVertical: 20 },
  tipsTitle: { color: "#ffa726", fontSize: 18, fontWeight: "bold" },
  tipsText: { color: "#fff", fontSize: 16, marginTop: 8 },
  inputContainer: { marginBottom: 20 },
  input: { backgroundColor: "#000000", color: '#fff', padding: 12, borderRadius: 8, marginBottom: 10, fontSize: 16 },
  button: { backgroundColor: "#007bff", padding: 12, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  safeArea: {
    flex: 1,
    backgroundColor: "#25292e", 
  },
  
});
