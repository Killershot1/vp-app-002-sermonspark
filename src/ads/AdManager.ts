import APP_CONFIG from "../config/app-config";
import { PurchaseManager } from "../iap/PurchaseManager";

const MIN_ACTIONS = 3;
const MIN_INTERVAL_MS = 180000;
const MAX_PER_SESSION = 5;

export type AdConfig = {
  sdkKey: string;
  bannerAdUnit: string;
  interstitialAdUnit: string;
  rewardedAdUnit: string;
};

type AppLovinSdk = {
  initialize: (sdkKey: string) => Promise<void> | void;
  loadInterstitial: (adUnitId: string) => void;
  loadRewardedAd: (adUnitId: string) => void;
  showBanner: (adUnitId: string) => void;
  hideBanner: (adUnitId: string) => void;
  isInterstitialReady: (adUnitId: string) => Promise<boolean> | boolean;
  showInterstitial: (adUnitId: string) => void;
  isRewardedAdReady: (adUnitId: string) => Promise<boolean> | boolean;
  showRewardedAd: (adUnitId: string) => void;
  addListener: (eventName: string, handler: () => void) => { remove?: () => void } | void;
};

export type CreateAdManagerOptions = {
  sdkLoader: () => Promise<AppLovinSdk>;
  config: AdConfig;
  isPremium: () => Promise<boolean> | boolean;
  now?: () => number;
};

export type AdManagerApi = {
  init: () => Promise<void>;
  showBanner: () => Promise<void>;
  hideBanner: () => Promise<void>;
  onUserAction: () => Promise<void>;
  showRewarded: (onSuccess: () => void) => Promise<void>;
};

export function createAdManager(options: CreateAdManagerOptions): AdManagerApi {
  const now = options.now ?? Date.now;
  let sdkPromise: Promise<AppLovinSdk> | null = null;
  let sessionActions = 0;
  let lastInterstitialAt = 0;
  let sessionInterstitialCount = 0;

  const getSdk = async () => {
    sdkPromise ??= options.sdkLoader();
    return sdkPromise;
  };

  return {
    init: async () => {
      const sdk = await getSdk();
      await sdk.initialize(options.config.sdkKey);
      sdk.loadInterstitial(options.config.interstitialAdUnit);
      sdk.loadRewardedAd(options.config.rewardedAdUnit);
    },
    showBanner: async () => {
      if (await options.isPremium()) return;
      const sdk = await getSdk();
      sdk.showBanner(options.config.bannerAdUnit);
    },
    hideBanner: async () => {
      const sdk = await getSdk();
      sdk.hideBanner(options.config.bannerAdUnit);
    },
    onUserAction: async () => {
      if (await options.isPremium()) return;
      sessionActions += 1;

      const currentTime = now();
      const elapsed = currentTime - lastInterstitialAt;
      const sdk = await getSdk();

      if (
        sessionActions >= MIN_ACTIONS &&
        elapsed >= MIN_INTERVAL_MS &&
        sessionInterstitialCount < MAX_PER_SESSION &&
        (await sdk.isInterstitialReady(options.config.interstitialAdUnit))
      ) {
        sdk.showInterstitial(options.config.interstitialAdUnit);
        lastInterstitialAt = currentTime;
        sessionInterstitialCount += 1;
        sdk.loadInterstitial(options.config.interstitialAdUnit);
      }
    },
    showRewarded: async (onSuccess) => {
      const sdk = await getSdk();
      if (!(await sdk.isRewardedAdReady(options.config.rewardedAdUnit))) {
        onSuccess();
        return;
      }

      let delivered = false;
      const deliver = () => {
        if (delivered) return;
        delivered = true;
        onSuccess();
        sdk.loadRewardedAd(options.config.rewardedAdUnit);
      };

      const subscription = sdk.addListener("OnRewardedAdReceivedRewardEvent", deliver);
      sdk.showRewardedAd(options.config.rewardedAdUnit);

      if (subscription && typeof subscription.remove === "function") {
        setTimeout(() => subscription.remove?.(), 30000);
      }
    },
  };
}

const createNoopAppLovinSdk = (): AppLovinSdk => ({
  initialize: async () => undefined,
  loadInterstitial: () => undefined,
  loadRewardedAd: () => undefined,
  showBanner: () => undefined,
  hideBanner: () => undefined,
  isInterstitialReady: () => false,
  showInterstitial: () => undefined,
  isRewardedAdReady: () => false,
  showRewardedAd: () => undefined,
  addListener: () => undefined,
});

const loadAppLovin = async (): Promise<AppLovinSdk> => {
  if (process.env.EXPO_OS === "web") {
    return createNoopAppLovinSdk();
  }

  const nativeModule = await import("react-native-applovin-max");
  const core = (nativeModule.default ?? nativeModule.AppLovinMAX ?? nativeModule) as Record<string, any>;
  const interstitial = nativeModule.InterstitialAd as Record<string, any> | undefined;
  const rewarded = nativeModule.RewardedAd as Record<string, any> | undefined;

  return {
    initialize: (sdkKey) => core.initialize?.(sdkKey),
    loadInterstitial: (adUnitId) =>
      interstitial?.loadAd ? interstitial.loadAd(adUnitId) : core.loadInterstitial?.(adUnitId),
    loadRewardedAd: (adUnitId) =>
      rewarded?.loadAd ? rewarded.loadAd(adUnitId) : core.loadRewardedAd?.(adUnitId),
    showBanner: (adUnitId) => core.showBanner?.(adUnitId),
    hideBanner: (adUnitId) => core.hideBanner?.(adUnitId),
    isInterstitialReady: (adUnitId) =>
      interstitial?.isAdReady
        ? interstitial.isAdReady(adUnitId)
        : Boolean(core.isInterstitialReady?.(adUnitId)),
    showInterstitial: (adUnitId) =>
      interstitial?.showAd ? interstitial.showAd(adUnitId) : core.showInterstitial?.(adUnitId),
    isRewardedAdReady: (adUnitId) =>
      rewarded?.isAdReady ? rewarded.isAdReady(adUnitId) : Boolean(core.isRewardedAdReady?.(adUnitId)),
    showRewardedAd: (adUnitId) =>
      rewarded?.showAd ? rewarded.showAd(adUnitId) : core.showRewardedAd?.(adUnitId),
    addListener: (eventName, handler) => {
      if (eventName === "OnRewardedAdReceivedRewardEvent" && rewarded?.addAdReceivedRewardEventListener) {
        rewarded.addAdReceivedRewardEventListener(handler);
        return { remove: () => rewarded.removeAdReceivedRewardEventListener?.() };
      }
      return core.addListener?.(eventName, handler);
    },
  };
};

export const AdManager = createAdManager({
  sdkLoader: loadAppLovin,
  config: {
    sdkKey: APP_CONFIG.APPLOVIN_SDK_KEY,
    bannerAdUnit: APP_CONFIG.BANNER_AD_UNIT,
    interstitialAdUnit: APP_CONFIG.INTERSTITIAL_AD_UNIT,
    rewardedAdUnit: APP_CONFIG.REWARDED_AD_UNIT,
  },
  isPremium: () => PurchaseManager.isAdFree(),
});
