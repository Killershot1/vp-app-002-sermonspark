import * as Linking from "expo-linking";
import { Text, View } from "react-native";
import { AppButton } from "../src/components/AppButton";
import { InfoCard } from "../src/components/InfoCard";
import { Screen } from "../src/components/Screen";
import { TopNav } from "../src/components/TopNav";
import APP_CONFIG from "../src/config/app-config";
import { STRINGS } from "../src/constants/strings";
import { isFirebaseConfigured } from "../src/services/firebase";

export default function SettingsScreen() {
  const openUrl = (url: string) => {
    Linking.openURL(url).catch(() => undefined);
  };

  return (
    <Screen>
      <TopNav />
      <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, fontSize: 28, fontWeight: "800" }}>
        {STRINGS.settings.title}
      </Text>

      <InfoCard title={APP_CONFIG.APP_NAME}>
        <Row label={STRINGS.settings.version} value={APP_CONFIG.VERSION} />
        <Row label={STRINGS.settings.category} value={APP_CONFIG.CATEGORY} />
        <Row label="Template" value={`Template ${APP_CONFIG.TEMPLATE}`} />
        <Row label="Firebase" value={isFirebaseConfigured() ? "Configured" : "Waiting for keys"} />
      </InfoCard>

      <InfoCard title={STRINGS.settings.support}>
        <Text selectable style={{ color: APP_CONFIG.MUTED_TEXT_COLOR }}>
          {APP_CONFIG.SUPPORT_EMAIL}
        </Text>
        <View style={{ gap: 10 }}>
          <AppButton
            label={STRINGS.settings.privacy}
            onPress={() => openUrl(APP_CONFIG.PRIVACY_POLICY_URL)}
            variant="secondary"
          />
          <AppButton
            label={STRINGS.settings.website}
            onPress={() => openUrl(APP_CONFIG.WEBSITE_URL)}
            variant="secondary"
          />
        </View>
      </InfoCard>
    </Screen>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 16 }}>
      <Text selectable style={{ color: APP_CONFIG.MUTED_TEXT_COLOR, flex: 1 }}>
        {label}
      </Text>
      <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, flex: 1, textAlign: "right" }}>
        {value}
      </Text>
    </View>
  );
}

