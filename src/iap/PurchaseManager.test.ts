import { describe, expect, it, vi } from "vitest";
import { createPurchaseManager } from "./PurchaseManager";

const makePurchases = () => ({
  configure: vi.fn().mockResolvedValue(undefined),
  getCustomerInfo: vi.fn().mockResolvedValue({
    entitlements: {
      active: {
        premium: { identifier: "premium" },
      },
    },
  }),
  getOfferings: vi.fn().mockResolvedValue({
    current: {
      availablePackages: [
        { identifier: "remove_ads", packageType: "CUSTOM" },
        { identifier: "premium", packageType: "CUSTOM" },
      ],
    },
  }),
  purchasePackage: vi.fn().mockResolvedValue({ customerInfo: {} }),
  restorePurchases: vi.fn().mockResolvedValue({}),
});

describe("PurchaseManager", () => {
  it("configures RevenueCat with the platform key and detects premium entitlements", async () => {
    const purchases = makePurchases();
    const manager = createPurchaseManager({
      purchasesLoader: async () => purchases,
      config: {
        androidKey: "android-key",
        iosKey: "ios-key",
      },
      platform: () => "android",
    });

    await manager.init("user-123");

    expect(purchases.configure).toHaveBeenCalledWith({
      apiKey: "android-key",
      appUserID: "user-123",
    });
    await expect(manager.isPremium()).resolves.toBe(true);
    await expect(manager.isAdFree()).resolves.toBe(true);
  });

  it("purchases packages by configured RevenueCat identifiers", async () => {
    const purchases = makePurchases();
    const manager = createPurchaseManager({
      purchasesLoader: async () => purchases,
      config: {
        androidKey: "android-key",
        iosKey: "ios-key",
      },
      platform: () => "ios",
    });

    await manager.purchasePremium();
    await manager.purchaseRemoveAds();

    expect(purchases.purchasePackage).toHaveBeenCalledWith(
      expect.objectContaining({ identifier: "premium" }),
    );
    expect(purchases.purchasePackage).toHaveBeenCalledWith(
      expect.objectContaining({ identifier: "remove_ads" }),
    );
  });
});

