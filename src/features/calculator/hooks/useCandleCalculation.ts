/**
 * useCandleCalculation.ts
 * Custom React Hook for Candle Calculation Logic
 * 
 * Manages state and provides a clean API for the calculator UI
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
    calculateCandle,
    calculateBatch,
    WAX_DATABASE,
    type CandleCalculationInput,
    type CandleCalculationResult,
    type BatchCalculationResult,
    type WaxBlend,
} from '../utils/waxPhysics';

// ============================================================================
// TYPES
// ============================================================================

export interface CandleCalculationState {
    // Inputs
    containerSize: number;
    fillPercentage: number;
    waxBlends: WaxBlend[];
    fragrancePercentage: number;
    dyeAmount: number;

    // Batch mode (Pro feature)
    batchMode: boolean;
    batchQuantity: number;

    // Unit preferences
    weightUnit: 'g' | 'oz' | 'lb';
    volumeUnit: 'oz' | 'ml';

    // Results
    result: CandleCalculationResult | null;
    batchResult: BatchCalculationResult | null;

    // UI state
    isCalculating: boolean;
    lastCalculatedAt: Date | null;
}

export interface CandleCalculationActions {
    // Setters for inputs
    setContainerSize: (size: number) => void;
    setFillPercentage: (percentage: number) => void;
    setWaxBlends: (blends: WaxBlend[]) => void;
    addWaxBlend: (waxType: string, percentage: number) => void;
    removeWaxBlend: (index: number) => void;
    updateWaxBlend: (index: number, updates: Partial<WaxBlend>) => void;
    setFragrancePercentage: (percentage: number) => void;
    setDyeAmount: (amount: number) => void;

    // Batch controls
    setBatchMode: (enabled: boolean) => void;
    setBatchQuantity: (quantity: number) => void;

    // Unit preferences
    setWeightUnit: (unit: 'g' | 'oz' | 'lb') => void;
    setVolumeUnit: (unit: 'oz' | 'ml') => void;

    // Actions
    calculate: () => void;
    reset: () => void;

    // Helpers
    getWaxTypes: () => typeof WAX_DATABASE;
    canAddMoreWaxTypes: () => boolean;
}

// ============================================================================
// HOOK
// ============================================================================

export function useCandleCalculation(
    initialState?: Partial<CandleCalculationState>
): [CandleCalculationState, CandleCalculationActions] {

    // State
    const [state, setState] = useState<CandleCalculationState>({
        // Default values
        containerSize: 8,
        fillPercentage: 85,
        waxBlends: [{ waxType: 'soy', percentage: 100 }],
        fragrancePercentage: 8,
        dyeAmount: 0,

        batchMode: false,
        batchQuantity: 10,

        weightUnit: 'oz',
        volumeUnit: 'oz',

        result: null,
        batchResult: null,

        isCalculating: false,
        lastCalculatedAt: null,

        // Override with initial state
        ...initialState,
    });

    // ============================================================================
    // ACTIONS
    // ============================================================================

    const setContainerSize = useCallback((size: number) => {
        setState(prev => ({ ...prev, containerSize: Math.max(0, size) }));
    }, []);

    const setFillPercentage = useCallback((percentage: number) => {
        setState(prev => ({
            ...prev,
            fillPercentage: Math.max(0, Math.min(100, percentage))
        }));
    }, []);

    const setWaxBlends = useCallback((blends: WaxBlend[]) => {
        setState(prev => ({ ...prev, waxBlends: blends }));
    }, []);

    const addWaxBlend = useCallback((waxType: string, percentage: number = 0) => {
        setState(prev => ({
            ...prev,
            waxBlends: [...prev.waxBlends, { waxType, percentage }]
        }));
    }, []);

    const removeWaxBlend = useCallback((index: number) => {
        setState(prev => ({
            ...prev,
            waxBlends: prev.waxBlends.filter((_, i) => i !== index)
        }));
    }, []);

    const updateWaxBlend = useCallback((index: number, updates: Partial<WaxBlend>) => {
        setState(prev => ({
            ...prev,
            waxBlends: prev.waxBlends.map((blend, i) =>
                i === index ? { ...blend, ...updates } : blend
            )
        }));
    }, []);

    const setFragrancePercentage = useCallback((percentage: number) => {
        setState(prev => ({
            ...prev,
            fragrancePercentage: Math.max(0, Math.min(20, percentage))
        }));
    }, []);

    const setDyeAmount = useCallback((amount: number) => {
        setState(prev => ({ ...prev, dyeAmount: Math.max(0, amount) }));
    }, []);

    const setBatchMode = useCallback((enabled: boolean) => {
        setState(prev => ({ ...prev, batchMode: enabled }));
    }, []);

    const setBatchQuantity = useCallback((quantity: number) => {
        setState(prev => ({
            ...prev,
            batchQuantity: Math.max(1, Math.floor(quantity))
        }));
    }, []);

    const setWeightUnit = useCallback((unit: 'g' | 'oz' | 'lb') => {
        setState(prev => ({ ...prev, weightUnit: unit }));
    }, []);

    const setVolumeUnit = useCallback((unit: 'oz' | 'ml') => {
        setState(prev => ({ ...prev, volumeUnit: unit }));
    }, []);

    // Main calculation function
    const calculate = useCallback(() => {
        setState(prev => ({ ...prev, isCalculating: true }));

        try {
            const input: CandleCalculationInput = {
                vesselVolume: state.containerSize, // תיקון שם המשתנה
                fillPercentage: state.fillPercentage,
                waxBlends: state.waxBlends,
                fragranceLoad: state.fragrancePercentage, // תיקון שם המשתנה (Load במקום Percentage)
                // dyeAmount כרגע לא נתמך בחישוב החדש שעשינו, אפשר להשאיר אותו אם הוא אופציונלי או למחוק זמנית
            };

            const result = calculateCandle(input);

            const updates: Partial<CandleCalculationState> = {
                result,
                lastCalculatedAt: new Date(),
                isCalculating: false,
            };

            // Calculate batch if in batch mode
            if (state.batchMode) {
                const batchResult = calculateBatch(input, state.batchQuantity);
                updates.batchResult = batchResult;
            } else {
                updates.batchResult = null;
            }

            setState(prev => ({ ...prev, ...updates }));
        } catch (error) {
            console.error('Calculation error:', error);
            setState(prev => ({
                ...prev,
                isCalculating: false,
                result: null,
                batchResult: null
            }));
        }
    }, [state]);

    // Reset to defaults
    const reset = useCallback(() => {
        setState({
            containerSize: 8,
            fillPercentage: 85,
            waxBlends: [{ waxType: 'soy', percentage: 100 }],
            fragrancePercentage: 8,
            dyeAmount: 0,
            batchMode: false,
            batchQuantity: 10,
            weightUnit: 'oz',
            volumeUnit: 'oz',
            result: null,
            batchResult: null,
            isCalculating: false,
            lastCalculatedAt: null,
        });
    }, []);

    // Helper: Get all available wax types
    const getWaxTypes = useCallback(() => WAX_DATABASE, []);

    // Helper: Check if user can add more wax types (max 4 for UI reasons)
    const canAddMoreWaxTypes = useCallback(() => {
        return state.waxBlends.length < 4;
    }, [state.waxBlends.length]);

    // ============================================================================
    // AUTO-CALCULATE ON INPUT CHANGE
    // ============================================================================

    useEffect(() => {
        // Debounce calculation
        const timer = setTimeout(() => {
            calculate();
        }, 300); // 300ms debounce

        return () => clearTimeout(timer);
    }, [
        state.containerSize,
        state.fillPercentage,
        state.waxBlends,
        state.fragrancePercentage,
        state.dyeAmount,
        state.batchMode,
        state.batchQuantity,
    ]);

    // ============================================================================
    // RETURN
    // ============================================================================

    const actions: CandleCalculationActions = {
        setContainerSize,
        setFillPercentage,
        setWaxBlends,
        addWaxBlend,
        removeWaxBlend,
        updateWaxBlend,
        setFragrancePercentage,
        setDyeAmount,
        setBatchMode,
        setBatchQuantity,
        setWeightUnit,
        setVolumeUnit,
        calculate,
        reset,
        getWaxTypes,
        canAddMoreWaxTypes,
    };

    return [state, actions];
}

// ============================================================================
// DERIVED DATA HOOKS
// ============================================================================

/**
 * Hook to get formatted results for display
 */
export function useFormattedResults(
    result: CandleCalculationResult | null,
    weightUnit: 'g' | 'oz' | 'lb' = 'oz'
) {
    return useMemo(() => {
        if (!result) return null;

        const getWeight = (grams: number) => {
            switch (weightUnit) {
                case 'g':
                    return `${grams.toFixed(1)}g`;
                case 'oz':
                    return `${(grams / 28.3495).toFixed(2)}oz`;
                case 'lb':
                    return `${(grams / 453.592).toFixed(3)}lb`;
            }
        };

        return {
            wax: getWeight(result.wax.weightGrams),
            fragrance: getWeight(result.fragrance.weightGrams),
            dye: result.dye ? getWeight(result.dye.weightGrams) : null,
            fragrancePercentage: `${result.validation.fragranceLoadStatus === 'safe' ? '✅' : result.validation.fragranceLoadStatus === 'near-limit' ? '⚡' : '⚠️'} ${result.blendedProperties.maxFragranceLoad.toFixed(1)}%`,
            meltingPoint: `${result.blendedProperties.effectiveMeltingPoint}°C`,
        };
    }, [result, weightUnit]);
}

/**
 * Hook to check if user has Pro features enabled
 * (This will integrate with RevenueCat in production)
 */
export function useProFeatures() {
    // TODO: Replace with actual Pro status from RevenueCat
    const [isPro, setIsPro] = useState(false);

    const requiresPro = useCallback((feature: string): boolean => {
        const proFeatures = [
            'batch_mode',
            'cost_calculator',
            'inventory',
            'cloud_sync',
            'multiple_wax_blends', // More than 1 wax type
        ];

        return proFeatures.includes(feature) && !isPro;
    }, [isPro]);

    return { isPro, setIsPro, requiresPro };
}

// ============================================================================
// USAGE EXAMPLE
// ============================================================================

/*
// In your React component:

function CalculatorScreen() {
  const [state, actions] = useCandleCalculation();
  const { isPro, requiresPro } = useProFeatures();
  const formatted = useFormattedResults(state.result, state.weightUnit);

  const handleAddWaxType = () => {
    if (requiresPro('multiple_wax_blends')) {
      // Show paywall
      navigation.navigate('Paywall');
      return;
    }
    
    actions.addWaxBlend('paraffin', 0);
  };

  return (
    <View>
      <Text>Container Size: {state.containerSize}oz</Text>
      <Slider
        value={state.containerSize}
        onValueChange={actions.setContainerSize}
        minimumValue={1}
        maximumValue={32}
      />
      
      {state.result && (
        <View>
          <Text>Wax Needed: {formatted.wax}</Text>
          <Text>Fragrance: {formatted.fragrance}</Text>
          {state.result.validation.warnings.map(w => (
            <Text key={w} style={{ color: 'orange' }}>{w}</Text>
          ))}
        </View>
      )}
    </View>
  );
}
*/