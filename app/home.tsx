import { useEffect, useMemo, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { AppButton } from "../src/components/AppButton";
import { InfoCard } from "../src/components/InfoCard";
import { Screen } from "../src/components/Screen";
import { TopNav } from "../src/components/TopNav";
import APP_CONFIG from "../src/config/app-config";
import { STRINGS } from "../src/constants/strings";
import { AdManager } from "../src/ads/AdManager";
import { PurchaseManager } from "../src/iap/PurchaseManager";
import { generateAiResponse } from "../src/services/ai-client";
import { historyStore, usageTracker } from "../src/services/template-runtime";

export default function HomeScreen() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [premium, setPremium] = useState(false);
  const [remainingUses, setRemainingUses] = useState(usageTracker.getRemainingUses());

  const canGenerate = useMemo(() => prompt.trim().length > 0 && !loading, [loading, prompt]);

  useEffect(() => {
    AdManager.init().catch(() => undefined);
    PurchaseManager.init("visionpixels-template-user").catch(() => undefined);
    PurchaseManager.isPremium().then(setPremium).catch(() => setPremium(false));
  }, []);

  const refreshUsage = () => setRemainingUses(usageTracker.getRemainingUses());

  const handleGenerate = async () => {
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt) {
      setError(STRINGS.home.promptRequired);
      return;
    }

    if (!premium && !usageTracker.canUse()) {
      setError(STRINGS.home.limitReached);
      refreshUsage();
      return;
    }

    setError("");
    setLoading(true);

    try {
      const generated = await generateAiResponse({
        proxyUrl: APP_CONFIG.AI_PROXY_URL,
        prompt: trimmedPrompt,
        systemPrompt: APP_CONFIG.AI_SYSTEM_PROMPT,
        maxTokens: 1000,
      });

      setResult(generated);
      if (!premium) usageTracker.recordUse();
      await historyStore.add({
        prompt: trimmedPrompt,
        result: generated,
        createdAt: new Date().toISOString(),
      });
      await AdManager.onUserAction();
    } catch (generationError) {
      setError(
        generationError instanceof Error
          ? generationError.message
          : "AI generation failed. Try again.",
      );
    } finally {
      refreshUsage();
      setLoading(false);
    }
  };

  const handleRewarded = () => {
    AdManager.showRewarded(() => {
      usageTracker.grantRewardedUses(5);
      refreshUsage();
      setError(STRINGS.home.rewardedUnavailable);
    }).catch(() => {
      usageTracker.grantRewardedUses(5);
      refreshUsage();
      setError(STRINGS.home.rewardedUnavailable);
    });
  };

  return (
    <Screen>
      <TopNav />
      <View style={{ gap: 6 }}>
        <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, fontSize: 28, fontWeight: "800" }}>
          {STRINGS.home.title}
        </Text>
        <Text selectable style={{ color: APP_CONFIG.MUTED_TEXT_COLOR, fontSize: 15 }}>
          {STRINGS.home.subtitle}
        </Text>
      </View>

      <InfoCard>
        <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, fontSize: 16, fontWeight: "700" }}>
          {STRINGS.home.inputLabel}
        </Text>
        <TextInput
          multiline
          value={prompt}
          onChangeText={setPrompt}
          placeholder={STRINGS.home.inputPlaceholder}
          placeholderTextColor={APP_CONFIG.MUTED_TEXT_COLOR}
          textAlignVertical="top"
          style={{
            minHeight: 140,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.16)",
            color: APP_CONFIG.TEXT_COLOR,
            fontSize: 16,
            padding: 14,
          }}
        />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <View style={{ flex: 1, minWidth: 180 }}>
            <AppButton
              label={loading ? STRINGS.home.generating : STRINGS.home.generate}
              onPress={handleGenerate}
              disabled={!canGenerate}
              loading={loading}
            />
          </View>
          <Text selectable style={{ color: APP_CONFIG.MUTED_TEXT_COLOR, fontVariant: ["tabular-nums"] }}>
            {premium ? STRINGS.premium.active : `${STRINGS.home.usesLeft}: ${remainingUses}`}
          </Text>
        </View>
        {!premium ? (
          <AppButton label={STRINGS.home.rewarded} onPress={handleRewarded} variant="secondary" />
        ) : null}
        {error ? (
          <Text selectable style={{ color: APP_CONFIG.SECONDARY_COLOR, lineHeight: 20 }}>
            {error}
          </Text>
        ) : null}
      </InfoCard>

      <InfoCard title={STRINGS.home.outputTitle}>
        <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, lineHeight: 22, minHeight: 120 }}>
          {result || STRINGS.home.emptyOutput}
        </Text>
      </InfoCard>
    </Screen>
  );
}

