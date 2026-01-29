// Candle-Craft MVP - Simplified State Management
// Reduced from 500+ lines to ~150 lines
// Removed: Auth, Premium, Experiments, Analytics

import { AppState, CandleRecipe, AppSettings } from "./types";

const STORAGE_KEY = "candle-craft-state";
const MAX_RECIPES = 100; // Prevent localStorage overflow

// Default state
const defaultSettings: AppSettings = {
  units: "imperial",
  theme: "auto",
  maxSavedRecipes: MAX_RECIPES,
};

const defaultState: AppState = {
  recipes: [],
  currentRecipe: null,
  settings: defaultSettings,
};

// State store
class Store {
  private state: AppState;
  private listeners: Set<(state: AppState) => void> = new Set();

  constructor() {
    this.state = this.loadState();
  }

  // Load state from localStorage
  private loadState(): AppState {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return defaultState;

      const parsed = JSON.parse(stored);
      return {
        ...defaultState,
        ...parsed,
        settings: { ...defaultSettings, ...parsed.settings },
      };
    } catch (error) {
      console.error("Failed to load state:", error);
      return defaultState;
    }
  }

  // Save state to localStorage
  private saveState(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (error) {
      console.error("Failed to save state:", error);
      // Handle quota exceeded
      if (error instanceof DOMException && error.name === "QuotaExceededError") {
        this.handleStorageFull();
      }
    }
  }

  // Handle storage full - remove oldest non-favorite recipes
  private handleStorageFull(): void {
    const nonFavorites = this.state.recipes
      .filter((r) => !r.favorite)
      .sort((a, b) => a.createdAt - b.createdAt);

    if (nonFavorites.length > 0) {
      // Remove oldest 10 non-favorites
      const toRemove = nonFavorites.slice(0, 10).map((r) => r.id);
      this.state.recipes = this.state.recipes.filter(
        (r) => !toRemove.includes(r.id)
      );
      this.saveState();
      alert("Storage full! Removed 10 oldest non-favorite recipes.");
    } else {
      alert("Storage full! Please delete some recipes manually.");
    }
  }

  // Subscribe to state changes
  subscribe(listener: (state: AppState) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  // Notify all listeners
  private notify(): void {
    this.listeners.forEach((listener) => listener(this.state));
  }

  // Get current state (immutable copy)
  getState(): AppState {
    return { ...this.state };
  }

  // === RECIPE ACTIONS ===

  addRecipe(recipe: CandleRecipe): void {
    // Check recipe limit
    if (this.state.recipes.length >= MAX_RECIPES) {
      this.handleStorageFull();
    }

    this.state = {
      ...this.state,
      recipes: [...this.state.recipes, recipe],
    };
    this.saveState();
    this.notify();
  }

  updateRecipe(id: string, updates: Partial<CandleRecipe>): void {
    this.state = {
      ...this.state,
      recipes: this.state.recipes.map((recipe) =>
        recipe.id === id
          ? { ...recipe, ...updates, updatedAt: Date.now() }
          : recipe
      ),
    };
    this.saveState();
    this.notify();
  }

  deleteRecipe(id: string): void {
    this.state = {
      ...this.state,
      recipes: this.state.recipes.filter((r) => r.id !== id),
      currentRecipe:
        this.state.currentRecipe?.id === id ? null : this.state.currentRecipe,
    };
    this.saveState();
    this.notify();
  }

  toggleFavorite(id: string): void {
    const recipe = this.state.recipes.find((r) => r.id === id);
    if (recipe) {
      this.updateRecipe(id, { favorite: !recipe.favorite });
    }
  }

  setCurrentRecipe(recipe: CandleRecipe | null): void {
    this.state = {
      ...this.state,
      currentRecipe: recipe,
    };
    this.notify();
  }

  // === SETTINGS ACTIONS ===

  updateSettings(updates: Partial<AppSettings>): void {
    this.state = {
      ...this.state,
      settings: { ...this.state.settings, ...updates },
    };
    this.saveState();
    this.notify();
  }

  setUnits(units: "metric" | "imperial"): void {
    this.updateSettings({ units });
  }

  setTheme(theme: "light" | "dark" | "auto"): void {
    this.updateSettings({ theme });
    this.applyTheme(theme);
  }

  private applyTheme(theme: "light" | "dark" | "auto"): void {
    if (theme === "auto") {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }

  // === UTILITY ACTIONS ===

  clearAllRecipes(): void {
    if (confirm("Are you sure? This will delete ALL recipes.")) {
      this.state = {
        ...this.state,
        recipes: [],
        currentRecipe: null,
      };
      this.saveState();
      this.notify();
    }
  }

  exportRecipes(): void {
    const dataStr = JSON.stringify(this.state.recipes, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);

    const exportFileDefaultName = `candle-recipes-${Date.now()}.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  }

  // Initialize theme on startup
  init(): void {
    this.applyTheme(this.state.settings.theme);
  }
}

// Singleton instance
export const store = new Store();
store.init();

// React hook (for convenience)
import { useEffect, useState } from "react";

export function useStore(): AppState {
  const [state, setState] = useState<AppState>(store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(setState);
    return unsubscribe;
  }, []);

  return state;
}

export default store;
