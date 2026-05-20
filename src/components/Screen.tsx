import { PropsWithChildren } from "react";
import { ScrollView, StyleProp, ViewStyle } from "react-native";
import APP_CONFIG from "../config/app-config";

type ScreenProps = PropsWithChildren<{
  contentStyle?: StyleProp<ViewStyle>;
}>;

export function Screen({ children, contentStyle }: ScreenProps) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      style={{ flex: 1, backgroundColor: APP_CONFIG.BACKGROUND_COLOR }}
      contentContainerStyle={[
        {
          minHeight: "100%",
          padding: 20,
          gap: 16,
        },
        contentStyle,
      ]}
    >
      {children}
    </ScrollView>
  );
}

