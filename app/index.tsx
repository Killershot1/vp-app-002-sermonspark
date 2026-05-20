import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import APP_CONFIG from "../src/config/app-config";
import { STRINGS } from "../src/constants/strings";

export default function SplashScreen() {
  useEffect(() => {
    const timeout = setTimeout(() => router.replace("/home"), 850);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        padding: 24,
        backgroundColor: APP_CONFIG.BACKGROUND_COLOR,
      }}
    >
      <Text selectable style={{ color: APP_CONFIG.SECONDARY_COLOR, fontSize: 13, fontWeight: "700" }}>
        {STRINGS.splash.kicker}
      </Text>
      <Text
        selectable
        style={{
          color: APP_CONFIG.TEXT_COLOR,
          fontSize: 34,
          fontWeight: "800",
          textAlign: "center",
        }}
      >
        {STRINGS.splash.title}
      </Text>
      <Text selectable style={{ color: APP_CONFIG.MUTED_TEXT_COLOR, fontSize: 16, textAlign: "center" }}>
        {STRINGS.splash.tagline}
      </Text>
      <ActivityIndicator color={APP_CONFIG.PRIMARY_COLOR} />
    </View>
  );
}

