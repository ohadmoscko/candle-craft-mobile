
// Storage Service - localStorage wrapper with error handling

const STORAGE_PREFIX = "candle-craft-";

export class StorageService {
  /**
   * Get item from localStorage
   */
  static get<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(STORAGE_PREFIX + key);
      if (!item) return defaultValue;
      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Failed to get ${key} from storage:`, error);
      return defaultValue;
    }
  }

  /**
   * Set item in localStorage
   */
  static set<T>(key: string, value: T): boolean {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Failed to set ${key} in storage:`, error);
      
      // Handle quota exceeded
      if (error instanceof DOMException && error.name === "QuotaExceededError") {
        console.warn("LocalStorage quota exceeded");
      }
      
      return false;
    }
  }

  /**
   * Remove item from localStorage
   */
  static remove(key: string): void {
    try {
      localStorage.removeItem(STORAGE_PREFIX + key);
    } catch (error) {
      console.error(`Failed to remove ${key} from storage:`, error);
    }
  }

  /**
   * Clear all app data from localStorage
   */
  static clear(): void {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach((key) => {
        if (key.startsWith(STORAGE_PREFIX)) {
          localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.error("Failed to clear storage:", error);
    }
  }

  /**
   * Check if localStorage is available
   */
  static isAvailable(): boolean {
    try {
      const test = "__storage_test__";
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get storage size estimate in bytes
   */
  static getSize(): number {
    try {
      let total = 0;
      const keys = Object.keys(localStorage);
      keys.forEach((key) => {
        if (key.startsWith(STORAGE_PREFIX)) {
          const item = localStorage.getItem(key);
          if (item) {
            total += key.length + item.length;
          }
        }
      });
      return total * 2; // Characters are 2 bytes in UTF-16
    } catch (error) {
      console.error("Failed to calculate storage size:", error);
      return 0;
    }
  }
}

export default StorageService;

