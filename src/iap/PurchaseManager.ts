import APP_CONFIG from "../config/app-config";

type PlatformName = "android" | "ios";

type CustomerInfo = {
  entitlements?: {
    active?: Record<string, unknown>;
  };
};

type RevenueCatPackage = {
  identifier: string;
};

type RevenueCatSdk = {
  configure: (options: { apiKey: string; appUserID?: string }) => Promise<void> | void;
  getCustomerInfo: () => Promise<CustomerInfo>;
  getOfferings: () => Promise<{
    current?: {
      availablePackages?: RevenueCatPackage[];
    };
  }>;
  purchasePackage: (pkg: RevenueCatPackage) => Promise<unknown>;
  restorePurchases: () => Promise<CustomerInfo>;
};

export type CreatePurchaseManagerOptions = {
  purchasesLoader: () => Promise<RevenueCatSdk>;
  config: {
    androidKey: string;
    iosKey: string;
  };
  platform?: () => PlatformName;
};

export type PurchaseManagerApi = {
  init: (userId?: string) => Promise<void>;
  isPremium: () => Promise<boolean>;
  isAdFree: () => Promise<boolean>;
  purchaseRemoveAds: () => Promise<unknown>;
  purchasePremium: () => Promise<unknown>;
  restorePurchases: () => Promise<CustomerInfo>;
};

const hasEntitlement = (info: CustomerInfo, entitlement: string) =>
  Boolean(info.entitlements?.active?.[entitlement]);

export function createPurchaseManager(options: CreatePurchaseManagerOptions): PurchaseManagerApi {
  let sdkPromise: Promise<RevenueCatSdk> | null = null;
  const getSdk = async () => {
    sdkPromise ??= options.purchasesLoader();
    return sdkPromise;
  };

  const platform = options.platform ?? (() => (process.env.EXPO_OS === "ios" ? "ios" : "android"));

  const getPackage = async (identifier: string) => {
    const sdk = await getSdk();
    const offerings = await sdk.getOfferings();
    const pkg = offerings.current?.availablePackages?.find((item) => item.identifier === identifier);
    if (!pkg) {
      throw new Error(`RevenueCat package not found: ${identifier}`);
    }
    return pkg;
  };

  return {
    init: async (userId) => {
      const sdk = await getSdk();
      await sdk.configure({
        apiKey: platform() === "ios" ? options.config.iosKey : options.config.androidKey,
        appUserID: userId,
      });
    },
    isPremium: async () => {
      const sdk = await getSdk();
      const info = await sdk.getCustomerInfo();
      return hasEntitlement(info, "premium");
    },
    isAdFree: async () => {
      const sdk = await getSdk();
      const info = await sdk.getCustomerInfo();
      return hasEntitlement(info, "ad_free") || hasEntitlement(info, "premium");
    },
    purchaseRemoveAds: async () => {
      const sdk = await getSdk();
      return sdk.purchasePackage(await getPackage("remove_ads"));
    },
    purchasePremium: async () => {
      const sdk = await getSdk();
      return sdk.purchasePackage(await getPackage("premium"));
    },
    restorePurchases: async () => {
      const sdk = await getSdk();
      return sdk.restorePurchases();
    },
  };
}

const createNoopPurchases = (): RevenueCatSdk => ({
  configure: async () => undefined,
  getCustomerInfo: async () => ({ entitlements: { active: {} } }),
  getOfferings: async () => ({ current: { availablePackages: [] } }),
  purchasePackage: async () => ({ customerInfo: { entitlements: { active: {} } } }),
  restorePurchases: async () => ({ entitlements: { active: {} } }),
});

const loadPurchases = async (): Promise<RevenueCatSdk> => {
  if (process.env.EXPO_OS === "web") {
    return createNoopPurchases();
  }

  const nativeModule = await import("react-native-purchases");
  return (nativeModule.default ?? nativeModule) as unknown as RevenueCatSdk;
};

export const PurchaseManager = createPurchaseManager({
  purchasesLoader: loadPurchases,
  config: {
    androidKey: APP_CONFIG.REVENUECAT_KEY_ANDROID,
    iosKey: APP_CONFIG.REVENUECAT_KEY_IOS,
  },
});
