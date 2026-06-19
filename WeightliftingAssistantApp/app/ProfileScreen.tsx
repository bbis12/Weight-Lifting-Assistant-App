import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { LineChart } from "react-native-chart-kit";
import { Dimensions, SafeAreaView } from "react-native";

const screenWidth = Dimensions.get("window").width;

export default function ProfileScreen() {
  const [weight, setWeight] = useState('');
  const [muscleMass, setMuscleMass] = useState('');
  const [bodyFat, setBodyFat] = useState('');
  const [records, setRecords] = useState({
    weight: [70, 72, 74], 
    muscleMass: [30, 31, 32],
    bodyFat: [20, 19, 18],
  });

  const addRecord = () => {
    setRecords({
      weight: [...records.weight, parseFloat(weight)],
      muscleMass: [...records.muscleMass, parseFloat(muscleMass)],
      bodyFat: [...records.bodyFat, parseFloat(bodyFat)],
    });
    setWeight('');
    setMuscleMass('');
    setBodyFat('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Manage your account details and preferences</Text>

      <View style={styles.profileSection}>
        <Text style={styles.sectionTitle}>Name</Text>
        <Text style={styles.text}>Gyumin Kim</Text>
        <Text style={styles.sectionTitle}>Email</Text>
        <Text style={styles.text}>email@example.com</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Weight (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="Muscle Mass (%)" value={muscleMass} onChangeText={setMuscleMass} keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="Body Fat (%)" value={bodyFat} onChangeText={setBodyFat} keyboardType="numeric" />
        <TouchableOpacity style={styles.button} onPress={addRecord}>
          <Text style={styles.buttonText}>Add Record</Text>
        </TouchableOpacity>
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

      <Text style={styles.graphTitle}>Muscle Mass Progress</Text>
      <LineChart
        data={{
          labels: Array.from({ length: records.muscleMass.length }, (_, i) => i + 1),
          datasets: [{ data: records.muscleMass }],
        }}
        width={screenWidth - 32}
        height={220}
        yAxisSuffix="%"
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
      />

      <Text style={styles.graphTitle}>Body Fat Progress</Text>
      <LineChart
        data={{
          labels: Array.from({ length: records.bodyFat.length }, (_, i) => i + 1),
          datasets: [{ data: records.bodyFat }],
        }}
        width={screenWidth - 32}
        height={220}
        yAxisSuffix="%"
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
      />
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
  container: { flex: 1, backgroundColor: '#25292e', padding: 16 },
  title: { fontSize: 28, color: '#fff', fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#aaa', marginBottom: 16, textAlign: 'center' },
  profileSection: { marginBottom: 20 },
  sectionTitle: { fontSize: 20, color: '#fff', fontWeight: 'bold' },
  text: { fontSize: 16, color: '#ccc', marginTop: 4 },
  inputContainer: { marginBottom: 20 },
  input: { backgroundColor: '#000000',color: '#fff', padding: 12, borderRadius: 8, marginBottom: 10, fontSize: 16 },
  button: { backgroundColor: '#007bff', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  graphTitle: { fontSize: 20, color: '#fff', fontWeight: 'bold', marginVertical: 10, textAlign: 'center' },
  chart: { marginVertical: 8, borderRadius: 16 },
  safeArea: {
    flex: 1,
    backgroundColor: "#25292e", 
  },
  
});
