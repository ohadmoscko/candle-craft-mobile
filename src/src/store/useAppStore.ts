/**
 * useAppStore.ts
 * Global app settings and preferences
 * Replaces the manual Store class with Zustand
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// ============================================================================
// TYPES
// ============================================================================

export type UnitSystem = 'metric' | 'imperial';
export type Theme = 'light' | 'dark' | 'auto';

interface AppState {
    // Settings
    units: UnitSystem;
    theme: Theme;
    maxSavedRecipes: number;

    // UI State
    sidebarOpen: boolean;
    onboardingCompleted: boolean;

    // Actions
    setUnits: (units: UnitSystem) => void;
    setTheme: (theme: Theme) => void;
    setMaxSavedRecipes: (max: number) => void;
    toggleSidebar: () => void;
    completeOnboarding: () => void;
    resetSettings: () => void;
}

// ============================================================================
// STORE
// ============================================================================

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            // Default values
            units: 'imperial',
            theme: 'auto',
            maxSavedRecipes: 100,
            sidebarOpen: false,
            onboardingCompleted: false,

            // Actions
            setUnits: (units) => set({ units }),

            setTheme: (theme) => {
                set({ theme });

                // Apply theme to document
                const root = document.documentElement;
                if (theme === 'dark') {
                    root.classList.add('dark');
                } else if (theme === 'light') {
                    root.classList.remove('dark');
                } else {
                    // Auto - detect system preference
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    if (prefersDark) {
                        root.classList.add('dark');
                    } else {
                        root.classList.remove('dark');
                    }
                }
            },

            setMaxSavedRecipes: (maxSavedRecipes) => set({ maxSavedRecipes }),

            toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

            completeOnboarding: () => set({ onboardingCompleted: true }),

            resetSettings: () => set({
                units: 'imperial',
                theme: 'auto',
                maxSavedRecipes: 100,
            }),
        }),
        {
            name: 'candle-craft-settings', // localStorage key
            storage: createJSONStorage(() => localStorage),
        }
    )
);

// ============================================================================
// SELECTORS (for optimized re-renders)
// ============================================================================

export const selectUnits = (state: AppState) => state.units;
export const selectTheme = (state: AppState) => state.theme;
export const selectOnboardingStatus = (state: AppState) => state.onboardingCompleted;

// ============================================================================
// HOOKS (convenience)
// ============================================================================

/**
 * Hook to get and set units
 */
export function useUnits() {
    const units = useAppStore(selectUnits);
    const setUnits = useAppStore((state) => state.setUnits);

    return [units, setUnits] as const;
}

/**
 * Hook to get and set theme
 */
export function useTheme() {
    const theme = useAppStore(selectTheme);
    const setTheme = useAppStore((state) => state.setTheme);

    return [theme, setTheme] as const;
}

/**
 * Hook to check if onboarding was completed
 */
export function useOnboardingStatus() {
    return useAppStore(selectOnboardingStatus);
}

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/*
// In a component:

function SettingsPage() {
  const [units, setUnits] = useUnits();
  const [theme, setTheme] = useTheme();
  
  return (
    <div>
      <select value={units} onChange={(e) => setUnits(e.target.value)}>
        <option value="metric">Metric</option>
        <option value="imperial">Imperial</option>
      </select>
      
      <select value={theme} onChange={(e) => setTheme(e.target.value)}>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="auto">Auto</option>
      </select>
    </div>
  );
}

// Or use the store directly:
function Header() {
  const units = useAppStore(state => state.units);
  const toggleSidebar = useAppStore(state => state.toggleSidebar);
  
  return (
    <header>
      <button onClick={toggleSidebar}>Menu</button>
      <span>Units: {units}</span>
    </header>
  );
}
*/