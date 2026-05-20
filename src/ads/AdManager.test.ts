import { describe, expect, it, vi } from "vitest";
import { createAdManager } from "./AdManager";

const makeSdk = () => ({
  initialize: vi.fn().mockResolvedValue(undefined),
  loadInterstitial: vi.fn(),
  loadRewardedAd: vi.fn(),
  showBanner: vi.fn(),
  hideBanner: vi.fn(),
  isInterstitialReady: vi.fn().mockReturnValue(true),
  showInterstitial: vi.fn(),
  isRewardedAdReady: vi.fn().mockReturnValue(false),
  showRewardedAd: vi.fn(),
  addListener: vi.fn(),
});

describe("AdManager", () => {
  it("preloads ads on init and gates interstitials by actions, interval, and premium state", async () => {
    const sdk = makeSdk();
    let now = 1_000;
    const manager = createAdManager({
      sdkLoader: async () => sdk,
      config: {
        sdkKey: "sdk-key",
        bannerAdUnit: "banner",
        interstitialAdUnit: "interstitial",
        rewardedAdUnit: "rewarded",
      },
      isPremium: async () => false,
      now: () => now,
    });

    await manager.init();
    await manager.onUserAction();
    await manager.onUserAction();
    expect(sdk.showInterstitial).not.toHaveBeenCalled();

    now = 181_000;
    await manager.onUserAction();

    expect(sdk.initialize).toHaveBeenCalledWith("sdk-key");
    expect(sdk.loadInterstitial).toHaveBeenCalledWith("interstitial");
    expect(sdk.loadRewardedAd).toHaveBeenCalledWith("rewarded");
    expect(sdk.showInterstitial).toHaveBeenCalledWith("interstitial");
  });

  it("never shows interstitials for premium users", async () => {
    const sdk = makeSdk();
    const manager = createAdManager({
      sdkLoader: async () => sdk,
      config: {
        sdkKey: "sdk-key",
        bannerAdUnit: "banner",
        interstitialAdUnit: "interstitial",
        rewardedAdUnit: "rewarded",
      },
      isPremium: async () => true,
      now: () => 999_999,
    });

    await manager.onUserAction();
    await manager.onUserAction();
    await manager.onUserAction();

    expect(sdk.showInterstitial).not.toHaveBeenCalled();
  });

  it("grants rewarded value even when the rewarded ad is not ready", async () => {
    const sdk = makeSdk();
    const onSuccess = vi.fn();
    const manager = createAdManager({
      sdkLoader: async () => sdk,
      config: {
        sdkKey: "sdk-key",
        bannerAdUnit: "banner",
        interstitialAdUnit: "interstitial",
        rewardedAdUnit: "rewarded",
      },
      isPremium: async () => false,
      now: () => 1,
    });

    await manager.showRewarded(onSuccess);

    expect(onSuccess).toHaveBeenCalledOnce();
    expect(sdk.showRewardedAd).not.toHaveBeenCalled();
  });
});

