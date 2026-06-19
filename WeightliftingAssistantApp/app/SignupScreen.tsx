import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebaseConfig";
import { setDoc, doc } from "firebase/firestore";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";

export default function SignupScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const navigation = useNavigation();

  const handleSignup = async () => {
    if (!username || !email || !password) {
      Toast.show({
        type: "error",
        text1: "Signup Failed",
        text2: "Please fill in all fields.",
      });
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      Toast.show({
        type: "success",
        text1: "Account Created!",
        text2: "Press Log in to access.",
      });

      setDoc(doc(db, "users", user.uid), {
        username,
        email,
        workouts: [],
        friends: [],
      }).catch((firestoreError) => {
        console.error("Firestore Error (ignored):", firestoreError);
      });

    } catch (authError) {
      let errorMessage = "Something went wrong. Please try again.";

      if (authError.code === "auth/invalid-email") {
        errorMessage = "Invalid email format. Please enter a valid email.";
      } else if (authError.code === "auth/email-already-in-use") {
        errorMessage = "Email is already registered. Try logging in.";
      } else if (authError.code === "auth/weak-password") {
        errorMessage = "Password is too weak. Use at least 6 characters.";
      }

      Toast.show({
        type: "error",
        text1: "Signup Failed",
        text2: errorMessage,
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>
      <TextInput style={styles.input} placeholder="Username" value={username} onChangeText={setUsername} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Already have an account? Log In</Text>
      </TouchableOpacity>
      <Toast />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#25292e" },
  title: { fontSize: 28, color: "#fff", fontWeight: "bold", marginBottom: 16 },
  input: { backgroundColor: "#00008B", padding: 12, borderRadius: 8, width: "80%", marginBottom: 10 },
  button: { backgroundColor: "#007bff", padding: 12, borderRadius: 8, width: "80%", alignItems: "center" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  link: { color: "#ffa726", marginTop: 10 },
});
