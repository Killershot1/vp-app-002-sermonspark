import { PropsWithChildren } from "react";
import { Text, View } from "react-native";
import APP_CONFIG from "../config/app-config";

type InfoCardProps = PropsWithChildren<{
  title?: string;
}>;

export function InfoCard({ title, children }: InfoCardProps) {
  return (
    <View
      style={{
        backgroundColor: APP_CONFIG.SURFACE_COLOR,
        borderColor: "rgba(255,255,255,0.12)",
        borderRadius: 8,
        borderWidth: 1,
        gap: 10,
        padding: 16,
      }}
    >
      {title ? (
        <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, fontSize: 17, fontWeight: "700" }}>
          {title}
        </Text>
      ) : null}
      {children}
    </View>
  );
}

