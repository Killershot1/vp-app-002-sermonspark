import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { AppButton } from "../src/components/AppButton";
import { InfoCard } from "../src/components/InfoCard";
import { Screen } from "../src/components/Screen";
import { TopNav } from "../src/components/TopNav";
import APP_CONFIG from "../src/config/app-config";
import { STRINGS } from "../src/constants/strings";
import { PurchaseManager } from "../src/iap/PurchaseManager";

export default function PremiumScreen() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState("");
  const [premium, setPremium] = useState(false);

  useEffect(() => {
    PurchaseManager.init("visionpixels-template-user")
      .then(() => PurchaseManager.isPremium())
      .then(setPremium)
      .catch(() => setPremium(false));
  }, []);

  const runPurchase = async (kind: "remove_ads" | "premium" | "restore") => {
    setMessage("");
    setLoading(kind);
    try {
      if (kind === "remove_ads") await PurchaseManager.purchaseRemoveAds();
      if (kind === "premium") await PurchaseManager.purchasePremium();
      if (kind === "restore") await PurchaseManager.restorePurchases();
      const isPremium = await PurchaseManager.isPremium();
      setPremium(isPremium);
      setMessage(isPremium ? STRINGS.premium.active : "Purchase action completed.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Purchase action failed.");
    } finally {
      setLoading("");
    }
  };

  return (
    <Screen>
      <TopNav />
      <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, fontSize: 28, fontWeight: "800" }}>
        {STRINGS.premium.title}
      </Text>
      <Text selectable style={{ color: APP_CONFIG.MUTED_TEXT_COLOR, lineHeight: 21 }}>
        {premium ? STRINGS.premium.active : STRINGS.premium.subtitle}
      </Text>

      <InfoCard title={STRINGS.premium.premium}>
        <Plan label={STRINGS.premium.removeAds} price={APP_CONFIG.PRICE_REMOVE_ADS} />
        <Plan label={STRINGS.premium.premium} price={APP_CONFIG.PRICE_PREMIUM} />
        <Plan label={STRINGS.premium.lifetime} price={APP_CONFIG.PRICE_LIFETIME} />
        <Plan label={STRINGS.premium.monthly} price={APP_CONFIG.PRICE_MONTHLY} />
        <AppButton
          label={`${STRINGS.premium.removeAds} - ${APP_CONFIG.PRICE_REMOVE_ADS}`}
          onPress={() => runPurchase("remove_ads")}
          loading={loading === "remove_ads"}
        />
        <AppButton
          label={`${STRINGS.premium.premium} - ${APP_CONFIG.PRICE_PREMIUM}`}
          onPress={() => runPurchase("premium")}
          loading={loading === "premium"}
          variant="secondary"
        />
        <AppButton
          label={STRINGS.premium.restore}
          onPress={() => runPurchase("restore")}
          loading={loading === "restore"}
          variant="ghost"
        />
        {message ? (
          <Text selectable style={{ color: APP_CONFIG.SECONDARY_COLOR, lineHeight: 20 }}>
            {message}
          </Text>
        ) : null}
      </InfoCard>
    </Screen>
  );
}

function Plan({ label, price }: { label: string; price: string }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 16 }}>
      <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, fontWeight: "600", flex: 1 }}>
        {label}
      </Text>
      <Text selectable style={{ color: APP_CONFIG.MUTED_TEXT_COLOR }}>
        {price}
      </Text>
    </View>
  );
}

