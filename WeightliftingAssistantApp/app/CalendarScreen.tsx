import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, TextInput, FlatList, Alert, Button,SafeAreaView } from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function CalendarScreen() {
  const [selectedDate, setSelectedDate] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [workouts, setWorkouts] = useState({});
  const [exerciseName, setExerciseName] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const [restTime, setRestTime] = useState(60); 
  const [isResting, setIsResting] = useState(false);

  
  const startRestTimer = () => {
    setIsResting(true);
    let timer = restTime;
    const interval = setInterval(() => {
      timer -= 1;
      setRestTime(timer);
      if (timer === 0) {
        clearInterval(interval);
        setIsResting(false);
        setRestTime(60); 
        Alert.alert('Rest Over', 'Time to start your next set!');
      }
    }, 1000);
  };

  const saveWorkout = () => {
    if (!exerciseName || !sets || !reps) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newWorkout = { name: exerciseName, sets: parseInt(sets), reps: parseInt(reps) };
    setWorkouts(prev => ({
      ...prev,
      [selectedDate]: [...(prev[selectedDate] || []), newWorkout],
    }));
    setExerciseName('');
    setSets('');
    setReps('');
    setModalVisible(false);
  };

  const deleteWorkout = (index) => {
    setWorkouts(prev => {
      const updatedWorkouts = [...prev[selectedDate]];
      updatedWorkouts.splice(index, 1);
      return { ...prev, [selectedDate]: updatedWorkouts };
    });
  };

  const openEditModal = (index) => {
    const workout = workouts[selectedDate][index];
    setExerciseName(workout.name);
    setSets(workout.sets.toString());
    setReps(workout.reps.toString());
    setEditingIndex(index);
    setEditModalVisible(true);
  };

  const saveEditedWorkout = () => {
    setWorkouts(prev => {
      const updatedWorkouts = [...prev[selectedDate]];
      updatedWorkouts[editingIndex] = { name: exerciseName, sets: parseInt(sets), reps: parseInt(reps) };
      return { ...prev, [selectedDate]: updatedWorkouts };
    });
    setExerciseName('');
    setSets('');
    setReps('');
    setEditingIndex(null);
    setEditModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
    <View style={styles.container}>
      {/* Calendar Component */}
      <Calendar
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markedDates={{
          [selectedDate]: { selected: true, marked: true, selectedColor: 'blue' },
        }}
        style={styles.calendar}
      />

      {/* Display selected date's workouts */}
      {selectedDate && (
        <View style={styles.workoutContainer}>
          <Text style={styles.title}>Workouts on {selectedDate}</Text>
          {workouts[selectedDate] ? (
            <FlatList
              data={workouts[selectedDate]}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item, index }) => (
                <View style={styles.workoutItemContainer}>
                  <Text style={styles.workoutItem}>
                    {item.name} - {item.sets} sets x {item.reps} reps
                  </Text>
                  <TouchableOpacity onPress={() => openEditModal(index)} style={styles.editButton}>
                    <Text style={styles.buttonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => deleteWorkout(index)} style={styles.deleteButton}>
                    <Text style={styles.buttonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              )}
            />
          ) : (
            <Text style={styles.noWorkoutText}>No workouts added for this date</Text>
          )}

          {/* Button to add workout */}
          <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
            <Text style={styles.addButtonText}>Add Workout</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Modal for Adding Workouts */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Add Workout</Text>
          <TextInput style={styles.input} placeholder="Exercise Name" placeholderTextColor="#555" value={exerciseName} onChangeText={setExerciseName} />
          <TextInput style={styles.input} placeholder="Sets" placeholderTextColor="#555" value={sets} onChangeText={setSets} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="Reps" placeholderTextColor="#555" value={reps} onChangeText={setReps} keyboardType="numeric" />
          <Button title="Save Workout" onPress={saveWorkout} />
          <Button title="Start Rest Timer" onPress={startRestTimer} color="green" />
          <Button title="Cancel" color="red" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>

      {/* Modal for Editing Workouts */}
      <Modal visible={editModalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Edit Workout</Text>
          <TextInput style={styles.input} placeholder="Exercise Name" value={exerciseName} onChangeText={setExerciseName} />
          <TextInput style={styles.input} placeholder="Sets" value={sets} onChangeText={setSets} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="Reps" value={reps} onChangeText={setReps} keyboardType="numeric" />
          <Button title="Save Changes" onPress={saveEditedWorkout} />
          <Button title="Cancel" color="red" onPress={() => setEditModalVisible(false)} />
        </View>
      </Modal>

      {/* Rest Timer Display */}
      {isResting && (
        <View style={styles.restTimerContainer}>
          <Text style={styles.restTimerText}>Rest Time: {restTime} seconds</Text>
        </View>
      )}
    </View>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f4' },
  calendar: { marginBottom: 10 },
  workoutContainer: { padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  workoutItemContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 5 },
  workoutItem: { fontSize: 16, flex: 1 },
  noWorkoutText: { fontSize: 16, color: 'gray', textAlign: 'center' },
  addButton: { backgroundColor: 'blue', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  addButtonText: { color: '#fff', fontWeight: 'bold' },
  modalContainer: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: 'rgba(0,0,0,0.7)' },
  modalTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 12, fontSize: 16 },
  editButton: { backgroundColor: 'orange', padding: 10, borderRadius: 5, marginHorizontal: 5 },
  deleteButton: { backgroundColor: 'red', padding: 10, borderRadius: 5 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  restTimerContainer: { position: 'absolute', bottom: 50, alignSelf: 'center' },
  restTimerText: { fontSize: 18, fontWeight: 'bold' },
  safeArea: {
    flex: 1,
    backgroundColor: "#25292e", 
  },
});
