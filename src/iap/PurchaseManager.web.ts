export const PurchaseManager = {
  init: async () => undefined,
  isPremium: async () => false,
  isAdFree: async () => false,
  purchaseRemoveAds: async () => {
    throw new Error("Purchases require an Android or iOS build.");
  },
  purchasePremium: async () => {
    throw new Error("Purchases require an Android or iOS build.");
  },
  restorePurchases: async () => ({ entitlements: { active: {} } }),
};

export const createPurchaseManager = () => PurchaseManager;

