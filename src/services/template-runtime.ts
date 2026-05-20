import APP_CONFIG from "../config/app-config";
import { createHistoryStore } from "./history-store";
import { saveGenerationToFirestore } from "./firebase";
import { createUsageTracker } from "./usage";

export const historyStore = createHistoryStore({
  persistRemote: saveGenerationToFirestore,
});

export const usageTracker = createUsageTracker({
  freeUsesPerDay: APP_CONFIG.FREE_USES_PER_DAY,
});

