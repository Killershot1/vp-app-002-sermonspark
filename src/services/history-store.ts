export type HistoryItem = {
  id?: string;
  prompt: string;
  result: string;
  createdAt: string;
};

export type HistoryStoreOptions = {
  persistRemote?: (item: HistoryItem) => Promise<void>;
};

export type HistoryStore = {
  add: (item: HistoryItem) => Promise<HistoryItem>;
  list: () => Promise<HistoryItem[]>;
  clear: () => Promise<void>;
};

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export function createHistoryStore(options: HistoryStoreOptions = {}): HistoryStore {
  let items: HistoryItem[] = [];

  return {
    add: async (item) => {
      const storedItem = {
        ...item,
        id: item.id ?? createId(),
      };

      items = [storedItem, ...items].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );

      try {
        await options.persistRemote?.(storedItem);
      } catch {
        // Local history remains available when Firebase is offline or unconfigured.
      }

      return storedItem;
    },
    list: async () => [...items],
    clear: async () => {
      items = [];
    },
  };
}

export const localHistoryStore = createHistoryStore();

