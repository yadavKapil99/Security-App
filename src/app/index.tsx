import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function WelcomeScreen() {
  const [phone, setPhone] = useState("");

  const handleContinue = () => {
    if (phone.length < 10) {
      Alert.alert(
        "Invalid Phone Number",
        "Please enter a valid 10-digit phone number.",
      );
      return;
    }

    router.navigate({
      pathname: "/verify-phone",
      params: {
        phone,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📱</Text>
          </View>

          <Text style={styles.welcomeText}>Welcome to</Text>

          <Text style={styles.brandText}>Mobile Gator</Text>

          <Text style={styles.subtitle}>
            Securely verify your device and continue to your account.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Mobile Number</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.countryCode}>+91</Text>

            <TextInput
              placeholder="Enter phone number"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              maxLength={10}
              style={styles.input}
            />
          </View>

          <TouchableOpacity onPress={handleContinue} style={styles.button}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footerText}>
          By continuing, you agree to our Terms & Privacy Policy
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  header: {
    alignItems: "center",
    marginBottom: 40,
  },

  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
  },

  icon: {
    fontSize: 40,
  },

  welcomeText: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
    marginTop: 24,
  },

  brandText: {
    fontSize: 38,
    fontWeight: "800",
    color: "#2563EB",
    marginTop: 8,
  },

  subtitle: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 16,
    fontSize: 15,
    lineHeight: 22,
    paddingHorizontal: 10,
  },

  card: {
    backgroundColor: "#F9FAFB",
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  label: {
    color: "#374151",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 10,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 56,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    paddingHorizontal: 16,
  },

  countryCode: {
    fontSize: 18,
    fontWeight: "600",
    marginRight: 10,
    color: "#111827",
  },

  input: {
    flex: 1,
    fontSize: 18,
    color: "#111827",
  },

  button: {
    marginTop: 24,
    height: 56,
    backgroundColor: "#2563EB",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  footerText: {
    textAlign: "center",
    color: "#9CA3AF",
    marginTop: 24,
    fontSize: 13,
    lineHeight: 20,
  },
});
