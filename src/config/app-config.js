// CODEX: In cloned apps, customize this file first.

export default {
  APP_NAME: "SermonSpark AI",
  APP_TAGLINE: "Powerful sermons, Spirit-led",
  BUNDLE_ID: "com.visionpixels.sermonspark",
  VERSION: "1.0.0",
  CATEGORY: "Reference",
  TEMPLATE: "A",

  PRIMARY_COLOR: "#1B4F72",
  SECONDARY_COLOR: "#F39C12",
  BACKGROUND_COLOR: "#0D0D0D",
  SURFACE_COLOR: "#101A24",
  TEXT_COLOR: "#FFFFFF",
  MUTED_TEXT_COLOR: "#C8D5DF",
  FONT_DISPLAY: "System",
  FONT_BODY: "System",

  AI_PERSONA: "an experienced pastor and biblical scholar",
  AI_SYSTEM_PROMPT:
    "You are an experienced pastor and biblical scholar. Generate detailed sermon outlines, illustrations, and Bible commentary. Include: main scripture, 3-point outline, opening hook, illustrations, and closing call to action. Keep sermons theologically sound and practically applicable.",
  AI_PROXY_URL: "https://ai-proxy.visionpixels.autos/api/generate",
  DEEPSEEK_API_KEY: process.env.DEEPSEEK_API_KEY || "",
  FREE_USES_PER_DAY: 3,

  APPLOVIN_SDK_KEY: process.env.EXPO_PUBLIC_APPLOVIN_SDK_KEY || "[FROM APPLOVIN DASHBOARD]",
  BANNER_AD_UNIT: process.env.EXPO_PUBLIC_APPLOVIN_BANNER_AD_UNIT || "[FROM APPLOVIN]",
  INTERSTITIAL_AD_UNIT: process.env.EXPO_PUBLIC_APPLOVIN_INTERSTITIAL_AD_UNIT || "[FROM APPLOVIN]",
  REWARDED_AD_UNIT: process.env.EXPO_PUBLIC_APPLOVIN_REWARDED_AD_UNIT || "[FROM APPLOVIN]",

  IAP_REMOVE_ADS: "com.visionpixels.sermonspark.removeads",
  IAP_PREMIUM: "com.visionpixels.sermonspark.premium",
  IAP_LIFETIME: "com.visionpixels.sermonspark.lifetime",
  IAP_MONTHLY: "com.visionpixels.sermonspark.monthly",
  REVENUECAT_KEY_ANDROID: process.env.EXPO_PUBLIC_REVENUECAT_KEY_ANDROID || "[FROM REVENUECAT]",
  REVENUECAT_KEY_IOS: process.env.EXPO_PUBLIC_REVENUECAT_KEY_IOS || "[FROM REVENUECAT]",
  PRICE_REMOVE_ADS: "$1.99",
  PRICE_PREMIUM: "$4.99",
  PRICE_LIFETIME: "$14.99",
  PRICE_MONTHLY: "$1.99/mo",

  FIREBASE_API_KEY: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || "[FROM FIREBASE]",
  FIREBASE_AUTH_DOMAIN:
    process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || "visionpixels-sermonspark.firebaseapp.com",
  FIREBASE_PROJECT_ID: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || "visionpixels-sermonspark",
  FIREBASE_STORAGE_BUCKET:
    process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || "visionpixels-sermonspark.appspot.com",
  FIREBASE_MESSAGING_SENDER_ID: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "[FROM FIREBASE]",
  FIREBASE_APP_ID: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || "[FROM FIREBASE]",
  FIREBASE_MEASUREMENT_ID: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || "[FROM FIREBASE]",

  PLAY_STORE_CATEGORY: "BOOKS_AND_REFERENCE",
  APP_STORE_CATEGORY: "Reference",
  KEYWORDS_IOS: "sermon,pastor,bible,preaching,church,outline,homiletics",
  DEVELOPER_NAME: "Vision Pixels",
  SUPPORT_EMAIL: "support@visionpixels.co.zw",
  PRIVACY_POLICY_URL: "https://visionpixels.autos/privacy/sermonspark",
  WEBSITE_URL: "https://sermonspark.visionpixels.autos",
};
