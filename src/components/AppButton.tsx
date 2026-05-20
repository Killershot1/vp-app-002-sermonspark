import { ActivityIndicator, Pressable, Text } from "react-native";
import APP_CONFIG from "../config/app-config";

type AppButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary" | "ghost";
};

export function AppButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  variant = "primary",
}: AppButtonProps) {
  const backgroundColor =
    variant === "ghost"
      ? "transparent"
      : variant === "secondary"
        ? APP_CONFIG.SURFACE_COLOR
        : APP_CONFIG.PRIMARY_COLOR;

  const borderColor = variant === "ghost" ? APP_CONFIG.MUTED_TEXT_COLOR : backgroundColor;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 48,
        borderRadius: 8,
        borderWidth: 1,
        borderColor,
        backgroundColor,
        opacity: disabled ? 0.5 : pressed ? 0.82 : 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 16,
      })}
    >
      {loading ? (
        <ActivityIndicator color={APP_CONFIG.TEXT_COLOR} />
      ) : (
        <Text
          selectable
          style={{
            color: APP_CONFIG.TEXT_COLOR,
            fontWeight: "700",
            fontSize: 15,
          }}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

