/**
 * useRecipeStore.ts
 * Recipe management with Zustand
 * Replaces recipe-related logic from old Store.ts
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// ============================================================================
// TYPES (matching existing types.ts structure)
// ============================================================================

export type WaxType = 'soy' | 'paraffin' | 'beeswax' | 'coconut' | 'palm' | 'gel';
export type UnitSystem = 'metric' | 'imperial';

export interface RecipeStep {
    order: number;
    instruction: string;
    duration?: number;
    temperature?: number;
}

export interface CandleRecipe {
    id: string;
    name: string;
    waxType: WaxType;
    containerSize: number;
    scentName: string;
    scentLoad: number;
    quantity: number;
    units: UnitSystem;
    waxAmount: number;
    scentAmount: number;
    wickSize: string;
    meltTemp: number;
    pourTemp: number;
    steps: RecipeStep[];
    createdAt: number;
    updatedAt: number;
    favorite: boolean;
    completed: boolean;
    vibe?: string;
    notes?: string;
}

// ============================================================================
// STORE STATE
// ============================================================================

interface RecipeState {
    // Data
    recipes: CandleRecipe[];
    currentRecipe: CandleRecipe | null;

    // Actions - CRUD
    addRecipe: (recipe: CandleRecipe) => void;
    updateRecipe: (id: string, updates: Partial<CandleRecipe>) => void;
    deleteRecipe: (id: string) => void;
    setCurrentRecipe: (recipe: CandleRecipe | null) => void;

    // Actions - Recipe management
    toggleFavorite: (id: string) => void;
    toggleComplete: (id: string) => void;
    addNotes: (id: string, notes: string) => void;
    duplicateRecipe: (id: string) => void;

    // Actions - Bulk operations
    clearAllRecipes: () => void;
    importRecipes: (recipes: CandleRecipe[]) => void;
    exportRecipes: () => CandleRecipe[];

    // Queries
    getRecipeById: (id: string) => CandleRecipe | undefined;
    getFavoriteRecipes: () => CandleRecipe[];
    getCompletedRecipes: () => CandleRecipe[];
    getIncompleteRecipes: () => CandleRecipe[];
    searchRecipes: (query: string) => CandleRecipe[];
}

// ============================================================================
// STORE
// ============================================================================

export const useRecipeStore = create<RecipeState>()(
    persist(
        (set, get) => ({
            // Initial state
            recipes: [],
            currentRecipe: null,

            // ========================================================================
            // CRUD OPERATIONS
            // ========================================================================

            addRecipe: (recipe) => {
                set((state) => ({
                    recipes: [recipe, ...state.recipes], // New recipes at top
                    currentRecipe: recipe, // Set as current
                }));
            },

            updateRecipe: (id, updates) => {
                set((state) => ({
                    recipes: state.recipes.map((recipe) =>
                        recipe.id === id
                            ? { ...recipe, ...updates, updatedAt: Date.now() }
                            : recipe
                    ),
                    // Update current recipe if it's the one being updated
                    currentRecipe:
                        state.currentRecipe?.id === id
                            ? { ...state.currentRecipe, ...updates, updatedAt: Date.now() }
                            : state.currentRecipe,
                }));
            },

            deleteRecipe: (id) => {
                set((state) => ({
                    recipes: state.recipes.filter((recipe) => recipe.id !== id),
                    // Clear current recipe if it was deleted
                    currentRecipe: state.currentRecipe?.id === id ? null : state.currentRecipe,
                }));
            },

            setCurrentRecipe: (recipe) => {
                set({ currentRecipe: recipe });
            },

            // ========================================================================
            // RECIPE MANAGEMENT
            // ========================================================================

            toggleFavorite: (id) => {
                set((state) => ({
                    recipes: state.recipes.map((recipe) =>
                        recipe.id === id
                            ? { ...recipe, favorite: !recipe.favorite, updatedAt: Date.now() }
                            : recipe
                    ),
                }));
            },

            toggleComplete: (id) => {
                set((state) => ({
                    recipes: state.recipes.map((recipe) =>
                        recipe.id === id
                            ? { ...recipe, completed: !recipe.completed, updatedAt: Date.now() }
                            : recipe
                    ),
                }));
            },

            addNotes: (id, notes) => {
                get().updateRecipe(id, { notes });
            },

            duplicateRecipe: (id) => {
                const original = get().getRecipeById(id);
                if (!original) return;

                const duplicate: CandleRecipe = {
                    ...original,
                    id: crypto.randomUUID(),
                    name: `${original.name} (Copy)`,
                    createdAt: Date.now(),
                    updatedAt: Date.now(),
                    completed: false,
                };

                get().addRecipe(duplicate);
            },

            // ========================================================================
            // BULK OPERATIONS
            // ========================================================================

            clearAllRecipes: () => {
                if (confirm('Are you sure you want to delete all recipes? This cannot be undone.')) {
                    set({ recipes: [], currentRecipe: null });
                }
            },

            importRecipes: (recipes) => {
                set((state) => ({
                    recipes: [...recipes, ...state.recipes],
                }));
            },

            exportRecipes: () => {
                return get().recipes;
            },

            // ========================================================================
            // QUERIES
            // ========================================================================

            getRecipeById: (id) => {
                return get().recipes.find((recipe) => recipe.id === id);
            },

            getFavoriteRecipes: () => {
                return get().recipes.filter((recipe) => recipe.favorite);
            },

            getCompletedRecipes: () => {
                return get().recipes.filter((recipe) => recipe.completed);
            },

            getIncompleteRecipes: () => {
                return get().recipes.filter((recipe) => !recipe.completed);
            },

            searchRecipes: (query) => {
                const lowerQuery = query.toLowerCase();
                return get().recipes.filter(
                    (recipe) =>
                        recipe.name.toLowerCase().includes(lowerQuery) ||
                        recipe.scentName.toLowerCase().includes(lowerQuery) ||
                        recipe.waxType.toLowerCase().includes(lowerQuery)
                );
            },
        }),
        {
            name: 'candle-craft-recipes', // localStorage key
            storage: createJSONStorage(() => localStorage),
        }
    )
);

// ============================================================================
// SELECTORS
// ============================================================================

export const selectRecipes = (state: RecipeState) => state.recipes;
export const selectCurrentRecipe = (state: RecipeState) => state.currentRecipe;
export const selectRecipeCount = (state: RecipeState) => state.recipes.length;
export const selectFavoriteCount = (state: RecipeState) =>
    state.recipes.filter(r => r.favorite).length;

// ============================================================================
// HOOKS
// ============================================================================

/**
 * Get all recipes
 */
export function useRecipes() {
    return useRecipeStore(selectRecipes);
}

/**
 * Get current recipe
 */
export function useCurrentRecipe() {
    return useRecipeStore(selectCurrentRecipe);
}

/**
 * Get recipe by ID
 */
export function useRecipeById(id: string | undefined) {
    return useRecipeStore((state) =>
        id ? state.getRecipeById(id) : undefined
    );
}

/**
 * Get favorite recipes
 */
export function useFavoriteRecipes() {
    return useRecipeStore((state) => state.getFavoriteRecipes());
}

/**
 * Recipe actions
 */
export function useRecipeActions() {
    return {
        addRecipe: useRecipeStore((state) => state.addRecipe),
        updateRecipe: useRecipeStore((state) => state.updateRecipe),
        deleteRecipe: useRecipeStore((state) => state.deleteRecipe),
        toggleFavorite: useRecipeStore((state) => state.toggleFavorite),
        toggleComplete: useRecipeStore((state) => state.toggleComplete),
        duplicateRecipe: useRecipeStore((state) => state.duplicateRecipe),
    };
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Export recipes as JSON file
 */
export function downloadRecipesJSON() {
    const store = useRecipeStore.getState();
    const recipes = store.exportRecipes();

    const blob = new Blob([JSON.stringify(recipes, null, 2)], {
        type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `candle-recipes-${Date.now()}.json`;
    link.click();

    URL.revokeObjectURL(url);
}

/**
 * Import recipes from JSON file
 */
export async function uploadRecipesJSON(file: File) {
    try {
        const text = await file.text();
        const recipes = JSON.parse(text) as CandleRecipe[];

        // Validate recipes (basic check)
        if (!Array.isArray(recipes)) {
            throw new Error('Invalid recipe file format');
        }

        const store = useRecipeStore.getState();
        store.importRecipes(recipes);

        return { success: true, count: recipes.length };
    } catch (error) {
        console.error('Failed to import recipes:', error);
        return { success: false, error: (error as Error).message };
    }
}

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/*
// In a component:

function SavedRecipesPage() {
  const recipes = useRecipes();
  const { deleteRecipe, toggleFavorite } = useRecipeActions();
  
  return (
    <div>
      {recipes.map((recipe) => (
        <div key={recipe.id}>
          <h3>{recipe.name}</h3>
          <button onClick={() => toggleFavorite(recipe.id)}>
            {recipe.favorite ? '★' : '☆'}
          </button>
          <button onClick={() => deleteRecipe(recipe.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

// Or use specific queries:
function FavoritesPage() {
  const favorites = useFavoriteRecipes();
  
  return (
    <div>
      <h1>Favorites ({favorites.length})</h1>
      {favorites.map(recipe => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}

// Export/Import:
function SettingsPage() {
  const handleExport = () => {
    downloadRecipesJSON();
  };
  
  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const result = await uploadRecipesJSON(file);
      if (result.success) {
        alert(`Imported ${result.count} recipes`);
      } else {
        alert(`Import failed: ${result.error}`);
      }
    }
  };
  
  return (
    <div>
      <button onClick={handleExport}>Export Recipes</button>
      <input type="file" accept=".json" onChange={handleImport} />
    </div>
  );
}
*/