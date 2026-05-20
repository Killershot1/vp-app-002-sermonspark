import "react-native-gesture-handler";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import APP_CONFIG from "../src/config/app-config";

export default function RootLayout() {
  useEffect(() => {
    if (process.env.EXPO_OS === "web" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: APP_CONFIG.BACKGROUND_COLOR },
          headerStyle: { backgroundColor: APP_CONFIG.BACKGROUND_COLOR },
          headerTintColor: APP_CONFIG.TEXT_COLOR,
          headerTitleStyle: { color: APP_CONFIG.TEXT_COLOR },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="home" options={{ title: APP_CONFIG.APP_NAME }} />
        <Stack.Screen name="history" options={{ title: "History" }} />
        <Stack.Screen name="settings" options={{ title: "Settings" }} />
        <Stack.Screen name="premium" options={{ title: "Premium" }} />
      </Stack>
    </>
  );
}
