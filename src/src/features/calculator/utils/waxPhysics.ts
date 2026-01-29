// src/features/calculator/utils/waxPhysics.ts

export const WAX_DATABASE: Record<string, { name: string; density: number; maxFragrance: number; meltingPoint: number }> = {
    soy: { name: 'Soy Wax (464)', density: 0.9, maxFragrance: 10, meltingPoint: 115 },
    paraffin: { name: 'Paraffin', density: 0.92, maxFragrance: 6, meltingPoint: 130 },
    beeswax: { name: 'Beeswax', density: 0.96, maxFragrance: 0, meltingPoint: 145 },
    coconut: { name: 'Coconut Wax', density: 0.88, maxFragrance: 12, meltingPoint: 100 },
};

export interface WaxBlend {
    waxType: string;
    percentage: number;
}

export interface CandleCalculationInput {
    vesselVolume: number;
    fillPercentage: number; // הוספנו את זה
    waxDensity?: number;
    fragranceLoad: number;
    candleCount?: number;
    waxBlends: WaxBlend[];
}

export interface CandleCalculationResult {
    wax: { weightGrams: number };
    fragrance: { weightGrams: number };
    dye: { weightGrams: number } | null;
    totalWeight: number;
    validation: {
        fragranceLoadStatus: 'safe' | 'near-limit' | 'unsafe';
    };
    blendedProperties: {
        maxFragranceLoad: number;
        effectiveMeltingPoint: number;
    };
}

export interface BatchCalculationResult {
    totalWax: number;
    totalFragrance: number;
    totalWeight: number;
}

export const calculateCandle = (input: CandleCalculationInput): CandleCalculationResult => {
    // 1. חישוב צפיפות משוקללת
    let effectiveDensity = 0;
    let maxFragranceLoad = 0;
    let effectiveMeltingPoint = 0;

    input.waxBlends.forEach(blend => {
        const waxData = WAX_DATABASE[blend.waxType] || WAX_DATABASE['soy'];
        const ratio = blend.percentage / 100;

        effectiveDensity += waxData.density * ratio;
        maxFragranceLoad += waxData.maxFragrance * ratio;
        effectiveMeltingPoint += waxData.meltingPoint * ratio;
    });

    // 2. חישוב נפח אפקטיבי (התחשבות באחוז מילוי)
    const targetVolume = input.vesselVolume * (input.fillPercentage / 100);

    // 3. חישוב משקלים
    const totalWeight = targetVolume * effectiveDensity;
    const fragranceAmount = (input.fragranceLoad / (100 + input.fragranceLoad)) * totalWeight;
    const waxAmount = totalWeight - fragranceAmount;

    // 4. בדיקת תקינות
    let status: 'safe' | 'near-limit' | 'unsafe' = 'safe';
    if (input.fragranceLoad > maxFragranceLoad) status = 'unsafe';
    else if (input.fragranceLoad > maxFragranceLoad * 0.9) status = 'near-limit';

    return {
        wax: { weightGrams: waxAmount },
        fragrance: { weightGrams: fragranceAmount },
        dye: null,
        totalWeight,
        validation: { fragranceLoadStatus: status },
        blendedProperties: {
            maxFragranceLoad,
            effectiveMeltingPoint: Math.round(effectiveMeltingPoint),
        }
    };
};

export const calculateBatch = (input: CandleCalculationInput, batchSize: number = 1): BatchCalculationResult => {
    const single = calculateCandle(input);

    return {
        totalWax: single.wax.weightGrams * batchSize,
        totalFragrance: single.fragrance.weightGrams * batchSize,
        totalWeight: single.totalWeight * batchSize,
    };
};