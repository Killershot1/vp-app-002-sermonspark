import APP_CONFIG from "../config/app-config";

export const STRINGS = {
  splash: {
    kicker: APP_CONFIG.DEVELOPER_NAME,
    title: APP_CONFIG.APP_NAME,
    tagline: APP_CONFIG.APP_TAGLINE,
  },
  nav: {
    home: "Home",
    history: "History",
    settings: "Settings",
    premium: "Premium",
  },
  home: {
    title: APP_CONFIG.APP_NAME,
    subtitle: APP_CONFIG.APP_TAGLINE,
    inputLabel: "What sermon are you preparing?",
    inputPlaceholder:
      "Enter the passage, theme, occasion, audience, tone, and sermon length you need.",
    generate: "Spark Sermon",
    generating: "Preparing outline...",
    outputTitle: "Sermon Draft",
    emptyOutput: "Your sermon outline, illustrations, and call to action will appear here.",
    usesLeft: "Free sermon sparks left today",
    rewarded: "Watch ad for 5 extra sermon sparks",
    rewardedUnavailable: "Extra sermon sparks added.",
    promptRequired: "Share a sermon passage, topic, or occasion before generating.",
    limitReached: "Daily free sermon sparks are finished. Upgrade or use a rewarded ad for more.",
  },
  history: {
    title: "Sermon Library",
    empty: "Sermon drafts you create in this session will appear here.",
  },
  settings: {
    title: "Settings",
    support: "Support",
    privacy: "Privacy Policy",
    website: "Vision Pixels Website",
    version: "Version",
    category: "Category",
  },
  premium: {
    title: "Premium",
    subtitle: "Remove ads and unlock unlimited sermon preparation.",
    removeAds: "Remove Ads",
    premium: "Unlimited Sermons",
    lifetime: "Lifetime Pro",
    monthly: "Monthly Pro",
    restore: "Restore Purchases",
    active: "Premium is active",
  },
};
