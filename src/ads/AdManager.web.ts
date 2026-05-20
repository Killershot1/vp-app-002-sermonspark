export const AdManager = {
  init: async () => undefined,
  showBanner: async () => undefined,
  hideBanner: async () => undefined,
  onUserAction: async () => undefined,
  showRewarded: async (onSuccess: () => void) => {
    onSuccess();
  },
};

export const createAdManager = () => AdManager;

