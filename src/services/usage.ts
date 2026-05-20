export type UsageTrackerOptions = {
  freeUsesPerDay: number;
  now?: () => Date;
};

export type UsageSnapshot = {
  dayKey: string;
  usedToday: number;
  rewardedUses: number;
};

export type UsageTracker = {
  canUse: () => boolean;
  recordUse: () => void;
  grantRewardedUses: (amount: number) => void;
  getRemainingUses: () => number;
  getSnapshot: () => UsageSnapshot;
};

const toDayKey = (date: Date) => date.toISOString().slice(0, 10);

export function createUsageTracker(options: UsageTrackerOptions): UsageTracker {
  const now = options.now ?? (() => new Date());
  let snapshot: UsageSnapshot = {
    dayKey: toDayKey(now()),
    usedToday: 0,
    rewardedUses: 0,
  };

  const refreshDay = () => {
    const currentDay = toDayKey(now());
    if (snapshot.dayKey !== currentDay) {
      snapshot = {
        dayKey: currentDay,
        usedToday: 0,
        rewardedUses: snapshot.rewardedUses,
      };
    }
  };

  const getRemainingUses = () => {
    refreshDay();
    return Math.max(0, options.freeUsesPerDay - snapshot.usedToday) + snapshot.rewardedUses;
  };

  return {
    canUse: () => getRemainingUses() > 0,
    recordUse: () => {
      refreshDay();
      if (snapshot.rewardedUses > 0) {
        snapshot.rewardedUses -= 1;
        return;
      }
      snapshot.usedToday += 1;
    },
    grantRewardedUses: (amount: number) => {
      if (amount <= 0) return;
      refreshDay();
      snapshot.rewardedUses += Math.floor(amount);
    },
    getRemainingUses,
    getSnapshot: () => {
      refreshDay();
      return { ...snapshot };
    },
  };
}

