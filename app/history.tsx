import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { Text, View } from "react-native";
import { InfoCard } from "../src/components/InfoCard";
import { Screen } from "../src/components/Screen";
import { TopNav } from "../src/components/TopNav";
import APP_CONFIG from "../src/config/app-config";
import { STRINGS } from "../src/constants/strings";
import { HistoryItem } from "../src/services/history-store";
import { historyStore } from "../src/services/template-runtime";

export default function HistoryScreen() {
  const [items, setItems] = useState<HistoryItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      let mounted = true;
      historyStore.list().then((nextItems) => {
        if (mounted) setItems(nextItems);
      });
      return () => {
        mounted = false;
      };
    }, []),
  );

  return (
    <Screen>
      <TopNav />
      <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, fontSize: 28, fontWeight: "800" }}>
        {STRINGS.history.title}
      </Text>

      {items.length === 0 ? (
        <InfoCard>
          <Text selectable style={{ color: APP_CONFIG.MUTED_TEXT_COLOR, lineHeight: 21 }}>
            {STRINGS.history.empty}
          </Text>
        </InfoCard>
      ) : (
        <View style={{ gap: 12 }}>
          {items.map((item) => (
            <InfoCard key={item.id ?? item.createdAt} title={item.prompt}>
              <Text selectable style={{ color: APP_CONFIG.MUTED_TEXT_COLOR, fontSize: 12 }}>
                {new Date(item.createdAt).toLocaleString()}
              </Text>
              <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, lineHeight: 22 }}>
                {item.result}
              </Text>
            </InfoCard>
          ))}
        </View>
      )}
    </Screen>
  );
}

