import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from "react-native";
import JailMonkey from "jail-monkey";
import { useDispatch, useSelector } from "react-redux";
import { setDevMode } from "@/store/slices/dataSlice";
import { router } from "expo-router";

const DevOptions = () => {
  const [loading, setLoading] = useState(true);
  const [developerMode, setDeveloperMode] = useState(false);
  const [adbEnabled, setAdbEnabled] = useState(false);
  const [mockLocation, setMockLocation] = useState(false);
  const [isRooted, setIsRooted] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    checkDeveloperOptions();
  }, []);

  const checkDeveloperOptions = async () => {
    try {
      let isDeveloperMode = false;

      try {
        const debugResult = (JailMonkey as any).isDebuggedMode?.();

        if (
          debugResult &&
          typeof debugResult === "object" &&
          typeof debugResult.then === "function"
        ) {
          isDeveloperMode = await debugResult;
        } else {
          isDeveloperMode = Boolean(debugResult);
        }
      } catch (error) {
        console.log("Developer Mode Check Failed:", error);
      }

      let isMockLocation = false;

      try {
        isMockLocation = Boolean(JailMonkey.canMockLocation());
      } catch (error) {
        console.log("Mock Location Check Failed:", error);
      }

      let rooted = false;

      try {
        rooted = Boolean(JailMonkey.isJailBroken());
      } catch (error) {
        console.log("Root Check Failed:", error);
      }

      let isAdbEnabled = false;

      try {
        if (
          "AdbEnabled" in (JailMonkey as any) &&
          typeof (JailMonkey as any).AdbEnabled === "function"
        ) {
          const adbResult = await (JailMonkey as any).AdbEnabled();
          isAdbEnabled = Boolean(adbResult);
        }
      } catch (error) {
        console.log("ADB Check Failed:", error);
      }

      setDeveloperMode(isDeveloperMode);
      setAdbEnabled(isAdbEnabled);
      setMockLocation(isMockLocation);
      setIsRooted(rooted);

      dispatch(
        setDevMode({
          isDeveloperMode,
          isAdbEnabled,
          isMockLocation,
          isRooted,
        })
      );

      if (
        isDeveloperMode ||
        isAdbEnabled ||
        isMockLocation ||
        rooted
      ) {
        Alert.alert(
          "Security Warning",
          "Developer mode, USB debugging, mock location, or root access detected."
        );
      }
    } catch (error) {
      console.log("Device Security Check Failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    router.replace("/main/installedApps" as any);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 12 }}>
          Checking device security...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Device Security Check</Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Developer Mode:
          <Text
            style={
              developerMode
                ? styles.dangerText
                : styles.successText
            }
          >
            {developerMode ? " Enabled" : " Disabled"}
          </Text>
        </Text>

        <Text style={styles.label}>
          USB Debugging:
          <Text
            style={
              adbEnabled
                ? styles.dangerText
                : styles.successText
            }
          >
            {adbEnabled ? " Enabled" : " Disabled"}
          </Text>
        </Text>

        <Text style={styles.label}>
          Mock Location:
          <Text
            style={
              mockLocation
                ? styles.dangerText
                : styles.successText
            }
          >
            {mockLocation ? " Detected" : " Not Detected"}
          </Text>
        </Text>

        <Text style={styles.label}>
          Root / Jailbreak:
          <Text
            style={
              isRooted
                ? styles.dangerText
                : styles.successText
            }
          >
            {isRooted ? " Detected" : " Not Detected"}
          </Text>
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleContinue}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DevOptions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#fff",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 24,
  },

  card: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: "#F5F5F5",
  },

  label: {
    fontSize: 18,
    marginBottom: 16,
  },

  successText: {
    color: "green",
    fontWeight: "700",
  },

  dangerText: {
    color: "red",
    fontWeight: "700",
  },

  button: {
    marginTop: 24,
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});