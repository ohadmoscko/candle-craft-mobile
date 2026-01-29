/**
 * store/index.ts
 * Central export point for all Zustand stores
 */

// ============================================================================
// STORE EXPORTS
// ============================================================================
import { useAppStore } from './useAppStore';
import { useRecipeStore } from './useRecipeStore';
import { useProStore } from './useProStore';

export {
  useAppStore,
  useUnits,
  useTheme,
  useOnboardingStatus,
  type UnitSystem,
  type Theme,
} from './useAppStore';

export {
  useRecipeStore,
  useRecipes,
  useCurrentRecipe,
  useRecipeById,
  useFavoriteRecipes,
  useRecipeActions,
  downloadRecipesJSON,
  uploadRecipesJSON,
  type CandleRecipe,
  type RecipeStep,
  type WaxType,
} from './useRecipeStore';

export {
  useProStore,
  useIsProActive,
  useSubscriptionTier,
  useCanUseFeature,
  useProActions,
  useProFeatures,
  getFeatureUsageStats,
  checkFreeTierLimit,
  PRO_FEATURES,
  FREE_LIMITS,
  type SubscriptionTier,
  type SubscriptionStatus,
  type ProFeature,
} from './useProStore';

// ============================================================================
// COMBINED HOOKS
// ============================================================================

/**
 * Get all stores at once (use sparingly - causes re-renders)
 */
export function useAllStores() {
  return {
    app: useAppStore(),
    recipes: useRecipeStore(),
    pro: useProStore(),
  };
}

/**
 * Reset all stores (useful for testing or logout)
 */
export function resetAllStores() {
  useAppStore.getState().resetSettings();
  useRecipeStore.getState().clearAllRecipes();
  // Pro store persists
}

// ============================================================================
// STORE PERSISTENCE UTILITIES
// ============================================================================

/**
 * Get total localStorage size used by app
 */
export function getStorageSize(): number {
  let total = 0;
  const keys = ['candle-craft-settings', 'candle-craft-recipes', 'candle-craft-pro'];

  keys.forEach((key) => {
    const item = localStorage.getItem(key);
    if (item) {
      total += item.length * 2; // UTF-16 = 2 bytes per char
    }
  });

  return total;
}

/**
 * Format storage size for display
 */
export function formatStorageSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Clear all app data (dangerous!)
 */
export function clearAllData() {
  if (confirm('⚠️ This will delete ALL your data. Are you absolutely sure?')) {
    localStorage.removeItem('candle-craft-settings');
    localStorage.removeItem('candle-craft-recipes');
    localStorage.removeItem('candle-craft-pro');

    // Reset stores to default
    window.location.reload();
  }
}

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/*
// Simple import in components:
import { useUnits, useRecipes, useIsProActive } from '@/store';

function MyComponent() {
  const [units, setUnits] = useUnits();
  const recipes = useRecipes();
  const isPro = useIsProActive();
  
  return (
    <div>
      <p>Units: {units}</p>
      <p>Recipes: {recipes.length}</p>
      <p>Pro: {isPro ? 'Yes' : 'No'}</p>
    </div>
  );
}

// Settings page with storage info:
import { getStorageSize, formatStorageSize } from '@/store';

function SettingsPage() {
  const storageSize = getStorageSize();
  
  return (
    <div>
      <p>Storage used: {formatStorageSize(storageSize)}</p>
    </div>
  );
}

// Admin/Debug panel:
import { useAllStores, clearAllData } from '@/store';

function DebugPanel() {
  const stores = useAllStores();
  
  return (
    <div>
      <pre>{JSON.stringify(stores, null, 2)}</pre>
      <button onClick={clearAllData}>
        Clear All Data
      </button>
    </div>
  );
}
*/