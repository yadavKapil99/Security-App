import React, { useEffect } from "react";
import { View, Text, Button } from "react-native";
import { Linking, Alert } from "react-native";
import { StyleSheet } from "react-native";
import { useSelector } from "react-redux";

const InstalledApps = () => {
  const data = useSelector((state: any) => state.securityData);

  console.log("App List from Redux:", data);
  // const checkApp = async () => {
  //   try {
  //     console.log("Checking if Paytm is installed...");
  //     const isInstalled = await Linking.canOpenURL("paytmmp://");
  //     console.log("Is Paytm installed?", isInstalled);

  //     if (isInstalled) {
  //       // Open the app or pass parameters
  //       await Linking.openURL("paytmmp://");
  //       console.log("Paytm is installed and opened");
  //     } else {
  //       console.log("Paytm is not installed");
  //       // Fallback redirecting to App/Play Store or web browser
  //       Alert.alert("Paytm Not Found", "Please install Paytm to proceed.");
  //     }
  //   } catch (error) {
  //     console.error("Failed to check URL scheme:", error);
  //   }
  // };

  // useEffect(() => {
  //   checkApp();
  // }, []);

  const handleContinue = () => {
  } 

  return (
    <View style={styles.container}>
      <Button
        title="Open a URL"
        onPress={handleContinue}
      />
    </View>
  );
};

export default InstalledApps;

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
