import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";
import * as Device from "expo-device";
import * as Network from "expo-network";
import { router } from "expo-router";
import { useDispatch } from 'react-redux';
import { setDeviceInfo, setIp, setLocation, setVpn } from "@/store/slices/dataSlice";

const api = axios.create({
  timeout: 5000,
});

const DEVICE_INFO = {
  brand: Device.brand,
  manufacturer: Device.manufacturer,
  modelName: Device.modelName,
  osName: Device.osName,
  osVersion: Device.osVersion,
  deviceType: Device.deviceType,
  isDevice: Device.isDevice,
};

type VpnData = {
  isVpn: boolean;
  provider: string | null;
  country: string | null;
};

export default function PermissionsScreen() {
  const [loading, setLoading] = useState(false);
  const [permissionsGranted, setPermissionsGranted] = useState(false);

  const dispatch = useDispatch();

  const getVpnInfo = async (ip: string): Promise<VpnData> => {
    try {
      const VPN_API_KEY = "aa1445b2411f4495a5deff44c3a403ad";

      const { data } = await api.get(
        `https://vpnapi.io/api/${ip}?key=${VPN_API_KEY}`,
      );

      return {
        isVpn: data?.security?.vpn ?? false,
        provider:
          data?.network?.autonomous_system_organization ?? null,
        country: data?.location?.country ?? null,
      };
    } catch (error) {
      console.log("VPN Check Failed:", error);

      return {
        isVpn: false,
        provider: null,
        country: null,
      };
    }
  };

  const handlePermission = useCallback(async () => {
    if (loading) return;

    try {
      setLoading(true);

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Permission Required",
          "Location permission is required to continue.",
        );
        return;
      }

      const [
        location,
        networkState,
        localIp,
        publicIpResponse,
      ] = await Promise.all([
        Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        }),
        Network.getNetworkStateAsync(),
        Network.getIpAddressAsync(),
        api
          .get("https://api.ipify.org?format=json")
          .then((res) => res.data)
          .catch(() => ({
            ip: "Unavailable",
          })),
      ]);

      const publicIp =
        publicIpResponse?.ip || "Unavailable";

      const vpnData =
        publicIp !== "Unavailable"
          ? await getVpnInfo(publicIp)
          : {
              isVpn: false,
              provider: null,
              country: null,
            };

      dispatch(setLocation(location));
      dispatch(setIp({ local: localIp, public: publicIp }));
      dispatch(setDeviceInfo(DEVICE_INFO));
      dispatch(setVpn(vpnData));

      setPermissionsGranted(true);

      Alert.alert(
        "Verification Complete",
        "Click Continue to proceed."
      );

    } catch (error) {
      console.error(
        "Verification Error:",
        axios.isAxiosError(error)
          ? error.response?.data || error.message
          : error,
      );

      Alert.alert(
        "Error",
        "Unable to complete verification.",
      );
    } finally {
      setLoading(false);
    }
  }, [loading]);

  const handleContinue = () => {
    router.replace("/main/devOption" as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <View style={styles.content}>
        <Text style={styles.title}>
          Permissions Required
        </Text>

        <Text style={styles.description}>
          To assess your eligibility and provide our
          services, we require access to the following:
        </Text>

        <View style={styles.card}>
          <View style={styles.itemRow}>
            <Text style={styles.itemIcon}>📍</Text>
            <Text style={styles.itemText}>
              Location Access
            </Text>
          </View>

          <View style={styles.itemRow}>
            <Text style={styles.itemIcon}>📱</Text>
            <Text style={styles.itemText}>
              Device Information
            </Text>
          </View>

          <View style={styles.itemRow}>
            <Text style={styles.itemIcon}>🌐</Text>
            <Text style={styles.itemText}>
              IP Address
            </Text>
          </View>
        </View>

        <View style={styles.noticeCard}>
          <Text style={styles.noticeText}>
            By continuing, you consent to the
            collection and processing of your
            location, device information and IP
            address for eligibility assessment,
            verification and account security in
            accordance with our Privacy Policy.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.permissionButton}
          onPress={handlePermission}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.permissionButtonText}>
              Allow Access
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          disabled={!permissionsGranted}
          onPress={handleContinue}
          activeOpacity={0.8}
          style={[
            styles.continueButton,
            !permissionsGranted &&
              styles.disabledButton,
          ]}
        >
          <Text style={styles.continueButtonText}>
            Continue
          </Text>
        </TouchableOpacity>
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

  title: {
    marginTop: 24,
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    color: "#111827",
  },

  description: {
    marginTop: 12,
    textAlign: "center",
    color: "#6B7280",
    fontSize: 15,
    lineHeight: 22,
  },

  card: {
    marginTop: 30,
    backgroundColor: "#F9FAFB",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  itemIcon: {
    fontSize: 20,
    marginRight: 12,
  },

  itemText: {
    fontSize: 16,
    color: "#111827",
    fontWeight: "500",
  },

  noticeCard: {
    marginTop: 20,
    backgroundColor: "#F3F4F6",
    borderRadius: 16,
    padding: 16,
  },

  noticeText: {
    textAlign: "center",
    color: "#4B5563",
    lineHeight: 22,
    fontSize: 14,
  },

  permissionButton: {
    marginTop: 28,
    height: 56,
    backgroundColor: "#2563EB",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  permissionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  continueButton: {
    marginTop: 14,
    height: 56,
    backgroundColor: "#16A34A",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.4,
  },

  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});