/**
 * useProStore.ts
 * Pro subscription management
 * Infrastructure for Freemium model
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// ============================================================================
// TYPES
// ============================================================================

export type SubscriptionTier = 'free' | 'pro' | 'lifetime';
export type SubscriptionStatus = 'active' | 'expired' | 'cancelled' | 'trial';

export interface Subscription {
    tier: SubscriptionTier;
    status: SubscriptionStatus;
    expiresAt: number | null; // Timestamp or null for lifetime
    trialEndsAt: number | null;
    purchasedAt: number | null;
}

export interface ProFeature {
    id: string;
    name: string;
    description: string;
    requiresPro: boolean;
    icon: string;
}

// ============================================================================
// FEATURE DEFINITIONS
// ============================================================================

export const PRO_FEATURES: Record<string, ProFeature> = {
    batch_mode: {
        id: 'batch_mode',
        name: 'Batch Calculator',
        description: 'Scale recipes for batch production (1-100 candles)',
        requiresPro: true,
        icon: '📦',
    },
    cost_calculator: {
        id: 'cost_calculator',
        name: 'Cost Calculator',
        description: 'Calculate production costs and profit margins',
        requiresPro: true,
        icon: '💰',
    },
    inventory_management: {
        id: 'inventory_management',
        name: 'Inventory Manager',
        description: 'Track materials and get reorder alerts',
        requiresPro: true,
        icon: '📊',
    },
    cloud_sync: {
        id: 'cloud_sync',
        name: 'Cloud Sync',
        description: 'Sync recipes across devices',
        requiresPro: true,
        icon: '☁️',
    },
    unlimited_recipes: {
        id: 'unlimited_recipes',
        name: 'Unlimited Recipes',
        description: 'Save unlimited recipes (Free: 5 recipes)',
        requiresPro: true,
        icon: '∞',
    },
    advanced_blending: {
        id: 'advanced_blending',
        name: 'Advanced Blending',
        description: 'Mix 2-4 different wax types',
        requiresPro: true,
        icon: '🧪',
    },
    export_pdf: {
        id: 'export_pdf',
        name: 'Export to PDF',
        description: 'Export recipes as professional PDFs',
        requiresPro: true,
        icon: '📄',
    },
};

// Free tier limits
export const FREE_LIMITS = {
    maxRecipes: 5,
    maxWaxBlends: 1, // Can only use single wax type
    maxBatchQuantity: 1, // Cannot use batch mode
};

// ============================================================================
// STORE STATE
// ============================================================================

interface ProState {
    // Subscription data
    subscription: Subscription;

    // Trial management
    trialStarted: boolean;
    trialDaysRemaining: number;

    // Feature access tracking
    featureAccessAttempts: Record<string, number>;

    // Actions
    checkSubscriptionStatus: () => SubscriptionStatus;
    isProActive: () => boolean;
    canUseFeature: (featureId: string) => boolean;
    trackFeatureAttempt: (featureId: string) => void;

    // Subscription management
    activateTrial: () => void;
    activatePro: (tier: SubscriptionTier) => void;
    cancelSubscription: () => void;
    restorePurchase: () => Promise<boolean>;

    // Queries
    getDaysRemaining: () => number | null;
    getFeatureList: (proOnly: boolean) => ProFeature[];
}

// ============================================================================
// STORE
// ============================================================================

export const useProStore = create<ProState>()(
    persist(
        (set, get) => ({
            // Default subscription (free tier)
            subscription: {
                tier: 'free',
                status: 'active',
                expiresAt: null,
                trialEndsAt: null,
                purchasedAt: null,
            },

            trialStarted: false,
            trialDaysRemaining: 7,
            featureAccessAttempts: {},

            // ========================================================================
            // SUBSCRIPTION STATUS
            // ========================================================================

            checkSubscriptionStatus: () => {
                const sub = get().subscription;

                // Check if lifetime
                if (sub.tier === 'lifetime') {
                    return 'active';
                }

                // Check if trial active
                if (sub.trialEndsAt && Date.now() < sub.trialEndsAt) {
                    return 'trial';
                }

                // Check if pro expired
                if (sub.expiresAt && Date.now() > sub.expiresAt) {
                    return 'expired';
                }

                return sub.status;
            },

            isProActive: () => {
                const status = get().checkSubscriptionStatus();
                return status === 'active' || status === 'trial';
            },

            canUseFeature: (featureId) => {
                const feature = PRO_FEATURES[featureId];

                // Feature doesn't exist or not pro feature
                if (!feature || !feature.requiresPro) {
                    return true;
                }

                // Check pro status
                return get().isProActive();
            },

            trackFeatureAttempt: (featureId) => {
                set((state) => ({
                    featureAccessAttempts: {
                        ...state.featureAccessAttempts,
                        [featureId]: (state.featureAccessAttempts[featureId] || 0) + 1,
                    },
                }));
            },

            // ========================================================================
            // SUBSCRIPTION MANAGEMENT
            // ========================================================================

            activateTrial: () => {
                const trialEndsAt = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days

                set({
                    subscription: {
                        tier: 'pro',
                        status: 'trial',
                        expiresAt: trialEndsAt,
                        trialEndsAt,
                        purchasedAt: null,
                    },
                    trialStarted: true,
                });
            },

            activatePro: (tier) => {
                const purchasedAt = Date.now();
                const expiresAt = tier === 'lifetime'
                    ? null
                    : purchasedAt + 365 * 24 * 60 * 60 * 1000; // 1 year

                set({
                    subscription: {
                        tier,
                        status: 'active',
                        expiresAt,
                        trialEndsAt: null,
                        purchasedAt,
                    },
                });
            },

            cancelSubscription: () => {
                set((state) => ({
                    subscription: {
                        ...state.subscription,
                        status: 'cancelled',
                    },
                }));
            },

            restorePurchase: async () => {
                // TODO: Implement RevenueCat restore
                // This is a stub for now
                console.log('Restore purchase - not implemented yet');
                return false;
            },

            // ========================================================================
            // QUERIES
            // ========================================================================

            getDaysRemaining: () => {
                const sub = get().subscription;

                if (sub.tier === 'lifetime') {
                    return null; // Lifetime has no expiry
                }

                if (!sub.expiresAt) {
                    return null;
                }

                const remaining = sub.expiresAt - Date.now();
                return Math.max(0, Math.ceil(remaining / (24 * 60 * 60 * 1000)));
            },

            getFeatureList: (proOnly) => {
                return Object.values(PRO_FEATURES).filter(
                    (feature) => !proOnly || feature.requiresPro
                );
            },
        }),
        {
            name: 'candle-craft-pro', // localStorage key
            storage: createJSONStorage(() => localStorage),
        }
    )
);

// ============================================================================
// SELECTORS
// ============================================================================

export const selectIsProActive = (state: ProState) => state.isProActive();
export const selectSubscriptionTier = (state: ProState) => state.subscription.tier;
export const selectDaysRemaining = (state: ProState) => state.getDaysRemaining();

// ============================================================================
// HOOKS
// ============================================================================

/**
 * Check if user has Pro access
 */
export function useIsProActive() {
    return useProStore(selectIsProActive);
}

/**
 * Get subscription tier
 */
export function useSubscriptionTier() {
    return useProStore(selectSubscriptionTier);
}

/**
 * Check if feature is available
 */
export function useCanUseFeature(featureId: string) {
    return useProStore((state) => state.canUseFeature(featureId));
}

/**
 * Get pro actions
 */
export function useProActions() {
    return {
        activateTrial: useProStore((state) => state.activateTrial),
        activatePro: useProStore((state) => state.activatePro),
        trackFeatureAttempt: useProStore((state) => state.trackFeatureAttempt),
    };
}

/**
 * Main hook for Pro features
 */
export function useProFeatures() {
    const isPro = useIsProActive();
    const canUseFeature = useProStore((state) => state.canUseFeature);
    const trackAttempt = useProStore((state) => state.trackFeatureAttempt);

    const requiresPro = (featureId: string): boolean => {
        const canUse = canUseFeature(featureId);

        if (!canUse) {
            trackAttempt(featureId);
        }

        return !canUse;
    };

    return {
        isPro,
        requiresPro,
        canUseFeature,
    };
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Calculate feature usage for analytics
 */
export function getFeatureUsageStats() {
    const state = useProStore.getState();
    const attempts = state.featureAccessAttempts;

    return Object.entries(attempts).map(([featureId, count]) => ({
        feature: PRO_FEATURES[featureId]?.name || featureId,
        attempts: count,
    }));
}

/**
 * Check if free tier limit is reached
 */
export function checkFreeTierLimit(_limitType: keyof typeof FREE_LIMITS): boolean {
    return true;

    // Implement specific checks based on limitType
    // This would integrate with recipe store, etc.
    return false;
}

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/*
// In a component that requires Pro:

function BatchCalculator() {
  const { isPro, requiresPro } = useProFeatures();
  const { activateTrial } = useProActions();
  
  const handleBatchModeToggle = () => {
    if (requiresPro('batch_mode')) {
      // Show paywall
      showPaywallModal();
      return;
    }
    
    // Enable batch mode
    enableBatchMode();
  };
  
  return (
    <div>
      <h2>Batch Calculator {!isPro && <ProBadge />}</h2>
      <button onClick={handleBatchModeToggle}>
        Enable Batch Mode
      </button>
    </div>
  );
}

// Show trial banner:
function TrialBanner() {
  const daysRemaining = useProStore(selectDaysRemaining);
  
  if (daysRemaining === null) return null;
  
  return (
    <div className="trial-banner">
      ⏰ {daysRemaining} days left in your trial
    </div>
  );
}

// Feature list in settings:
function ProFeaturesPage() {
  const proFeatures = useProStore(state => state.getFeatureList(true));
  const { isPro, canUseFeature } = useProFeatures();
  
  return (
    <div>
      <h2>Pro Features</h2>
      {proFeatures.map(feature => (
        <div key={feature.id}>
          <span>{feature.icon}</span>
          <h3>{feature.name}</h3>
          <p>{feature.description}</p>
          {canUseFeature(feature.id) ? (
            <span>✅ Active</span>
          ) : (
            <button onClick={() => showPaywallModal()}>
              Upgrade to Pro
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
*/