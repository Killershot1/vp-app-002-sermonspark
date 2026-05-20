import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import APP_CONFIG from "../config/app-config";
import { STRINGS } from "../constants/strings";

const links = [
  { href: "/home", label: STRINGS.nav.home },
  { href: "/history", label: STRINGS.nav.history },
  { href: "/settings", label: STRINGS.nav.settings },
  { href: "/premium", label: STRINGS.nav.premium },
] as const;

export function TopNav() {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {links.map((item) => (
        <Link key={item.href} href={item.href} asChild>
          <Pressable
            style={({ pressed }) => ({
              minHeight: 40,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.14)",
              backgroundColor: pressed ? APP_CONFIG.PRIMARY_COLOR : APP_CONFIG.SURFACE_COLOR,
              justifyContent: "center",
              paddingHorizontal: 12,
            })}
          >
            <Text selectable style={{ color: APP_CONFIG.TEXT_COLOR, fontWeight: "600" }}>
              {item.label}
            </Text>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

