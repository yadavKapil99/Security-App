import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";

export default function VerifyPhoneScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();

  const [otp, setOtp] = useState("");

  const handleVerify = () => {
    if (otp.length !== 6) return;

    console.log("Phone:", phone);
    console.log("OTP:", otp);

    router.replace('/main')

    // Verify OTP API call here
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🔐</Text>
          </View>

          <Text style={styles.title}>Verify OTP</Text>

          <Text style={styles.subtitle}>
            Enter the verification code sent to
          </Text>

          <Text style={styles.phoneText}>+91 {phone}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>6 Digit OTP</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter OTP"
            keyboardType="number-pad"
            maxLength={6}
            value={otp}
            onChangeText={setOtp}
          />

          <TouchableOpacity
            style={[
              styles.verifyButton,
              otp.length !== 6 && styles.disabledButton,
            ]}
            disabled={otp.length !== 6}
            onPress={handleVerify}
          >
            <Text style={styles.verifyButtonText}>
              Verify OTP
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.resendContainer}>
            <Text style={styles.resendText}>
              Resend OTP
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.timerText}>
          OTP expires in 02:00 minutes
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

  backButton: {
    position: "absolute",
    top: 60,
    left: 20,
    zIndex: 10,
  },

  backText: {
    fontSize: 28,
    color: "#111827",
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
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
  },

  icon: {
    fontSize: 40,
  },

  title: {
    marginTop: 24,
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    marginTop: 12,
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
  },

  phoneText: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: "700",
    color: "#2563EB",
  },

  card: {
    backgroundColor: "#F9FAFB",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 10,
  },

  input: {
    height: 56,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
    fontSize: 20,
    letterSpacing: 4,
    textAlign: "center",
  },

  verifyButton: {
    height: 56,
    backgroundColor: "#2563EB",
    borderRadius: 16,
    marginTop: 24,
    justifyContent: "center",
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.5,
  },

  verifyButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  resendContainer: {
    marginTop: 20,
    alignItems: "center",
  },

  resendText: {
    color: "#2563EB",
    fontSize: 15,
    fontWeight: "600",
  },

  timerText: {
    marginTop: 24,
    textAlign: "center",
    color: "#9CA3AF",
    fontSize: 14,
  },
});