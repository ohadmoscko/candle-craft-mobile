/**
 * theme.ts
 * Candle Craft - Zen & Craft Design System
 * 
 * A warm, organic color palette inspired by artisanal craft studios
 * and the natural materials used in candle making.
 */

// ============================================================================
// COLOR PALETTE
// ============================================================================

export const ZEN_COLORS = {
    // Primary - Warm Terracotta (inspired by clay containers)
    primary: {
        50: '#FDF5EF',
        100: '#F8E5D5',
        200: '#F0CAAC',
        300: '#E8B083',
        400: '#DD9865',
        500: '#D4A574',  // Main
        600: '#B88A5E',
        700: '#9C7049',
        800: '#7A5637',
        900: '#5C3F27',
    },

    // Secondary - Sage Green (natural, calming)
    secondary: {
        50: '#F5F8F2',
        100: '#E7EFE0',
        200: '#D4E0CB',
        300: '#C1D1B6',
        400: '#B5C2A8',  // Main
        500: '#A0B392',
        600: '#8FA380',
        700: '#758966',
        800: '#5C6D4F',
        900: '#44503B',
    },

    // Neutrals - Warm Grays (never pure black/white)
    neutral: {
        50: '#FAF8F5',   // Background
        100: '#F5F2EE',  // Elevated surface
        200: '#EBE6E0',
        300: '#D6CFC5',
        400: '#BFB5A9',
        500: '#A39C94',
        600: '#6B6358',  // Secondary text
        700: '#4A4239',
        800: '#3E3832',  // Primary text
        900: '#2B2520',
    },

    // Accent - Soft Lavender (premium features)
    accent: {
        50: '#F8F6FB',
        100: '#EDE9F3',
        200: '#DDD6E8',
        300: '#CEC3DD',
        400: '#C5B8D6',  // Main
        500: '#AFA0C5',
        600: '#9988B3',
        700: '#7D6B96',
        800: '#5E5071',
        900: '#443A52',
    },

    // Status Colors (subdued, not aggressive)
    status: {
        success: {
            light: '#E8F4E6',
            main: '#7BA876',
            dark: '#5A8656',
        },
        warning: {
            light: '#FFF3E6',
            main: '#E8A75C',
            dark: '#C68638',
        },
        error: {
            light: '#FCE9E6',
            main: '#D17A6F',
            dark: '#AF5B51',
        },
        info: {
            light: '#E6F1F8',
            main: '#7AB3D4',
            dark: '#5690B3',
        },
    },

    // Special
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
};

// ============================================================================
// TYPOGRAPHY
// ============================================================================

export const TYPOGRAPHY = {
    fontFamily: {
        // Body text - Clean, readable sans-serif
        regular: 'Inter-Regular',
        medium: 'Inter-Medium',
        semibold: 'Inter-SemiBold',
        bold: 'Inter-Bold',

        // Headings - Elegant serif for warmth
        heading: 'Merriweather-Regular',
        headingBold: 'Merriweather-Bold',

        // Monospace for measurements/numbers
        mono: 'RobotoMono-Regular',
    },

    // Type Scale (1.250 - Major Third)
    sizes: {
        h1: 32,      // Hero titles
        h2: 26,      // Page titles
        h3: 21,      // Section titles
        h4: 18,      // Card titles
        body: 16,    // Default body text
        bodySmall: 14,
        caption: 13, // Helper text
        tiny: 11,    // Labels
    },

    lineHeight: {
        tight: 1.2,
        normal: 1.5,
        relaxed: 1.75,
    },

    letterSpacing: {
        tight: -0.5,
        normal: 0,
        wide: 0.5,
        wider: 1,
    },
};

// ============================================================================
// SPACING SYSTEM (8px base unit)
// ============================================================================

export const SPACING = {
    xxs: 2,
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
};

// Common spacing patterns
export const LAYOUT = {
    screenPadding: SPACING.md,       // Horizontal padding for screens
    sectionSpacing: SPACING.xl,      // Vertical space between sections
    cardSpacing: SPACING.md,         // Space between cards
    inputSpacing: SPACING.sm,        // Space between input label and field
};

// ============================================================================
// BORDER RADIUS
// ============================================================================

export const RADIUS = {
    none: 0,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,  // Pill shape
};

// ============================================================================
// SHADOWS (Soft, organic depth)
// ============================================================================

export const SHADOWS = {
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },

    // Subtle elevation
    xs: {
        shadowColor: ZEN_COLORS.neutral[800],
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },

    // Card elevation
    sm: {
        shadowColor: ZEN_COLORS.neutral[800],
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 2,
    },

    // Modal/Dialog
    md: {
        shadowColor: ZEN_COLORS.neutral[800],
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 4,
    },

    // Floating action
    lg: {
        shadowColor: ZEN_COLORS.neutral[800],
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.16,
        shadowRadius: 24,
        elevation: 8,
    },
};

// ============================================================================
// COMPONENT TOKENS
// ============================================================================

export const COMPONENTS = {
    // Buttons
    button: {
        height: {
            small: 36,
            medium: 44,  // Default (accessibility minimum)
            large: 52,
        },
        paddingHorizontal: {
            small: SPACING.md,
            medium: SPACING.lg,
            large: SPACING.xl,
        },
    },

    // Input fields
    input: {
        height: 48,
        borderWidth: 1.5,
        borderColor: {
            default: ZEN_COLORS.neutral[300],
            focus: ZEN_COLORS.primary[500],
            error: ZEN_COLORS.status.error.main,
        },
    },

    // Cards
    card: {
        padding: SPACING.lg,
        borderRadius: RADIUS.lg,
        backgroundColor: ZEN_COLORS.white,
        ...SHADOWS.sm,
    },

    // Navigation bar
    navbar: {
        height: 60,
        backgroundColor: ZEN_COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: ZEN_COLORS.neutral[200],
    },

    // Tab bar
    tabBar: {
        height: 60,
        backgroundColor: ZEN_COLORS.white,
        borderTopWidth: 1,
        borderTopColor: ZEN_COLORS.neutral[200],
    },
};

// ============================================================================
// ANIMATION TIMINGS
// ============================================================================

export const ANIMATION = {
    duration: {
        fast: 150,      // Micro-interactions
        normal: 250,    // Default transitions
        slow: 400,      // Large movements
    },

    easing: {
        default: 'ease-in-out',
        easeIn: 'ease-in',
        easeOut: 'ease-out',
        spring: 'spring',
    },
};

// ============================================================================
// BREAKPOINTS (for responsive design, if needed)
// ============================================================================

export const BREAKPOINTS = {
    mobile: 0,
    tablet: 768,
    desktop: 1024,
};

// ============================================================================
// ACCESSIBILITY
// ============================================================================

export const ACCESSIBILITY = {
    // Minimum touch target size (iOS HIG / Material Design)
    minTouchTarget: 44,

    // Minimum contrast ratios (WCAG 2.1 AA)
    contrastRatios: {
        normalText: 4.5,
        largeText: 3.0,
        uiComponents: 3.0,
    },
};

// ============================================================================
// THEME VARIANTS
// ============================================================================

export interface Theme {
    colors: typeof ZEN_COLORS;
    typography: typeof TYPOGRAPHY;
    spacing: typeof SPACING;
    radius: typeof RADIUS;
    shadows: typeof SHADOWS;
    components: typeof COMPONENTS;
    animation: typeof ANIMATION;
    isDark: boolean;
}

// Light theme (default)
export const lightTheme: Theme = {
    colors: ZEN_COLORS,
    typography: TYPOGRAPHY,
    spacing: SPACING,
    radius: RADIUS,
    shadows: SHADOWS,
    components: COMPONENTS,
    animation: ANIMATION,
    isDark: false,
};

// Dark theme (optional - for future)
export const darkTheme: Theme = {
    ...lightTheme,
    colors: {
        ...ZEN_COLORS,
        // Override key colors for dark mode
        neutral: {
            ...ZEN_COLORS.neutral,
            50: ZEN_COLORS.neutral[900],
            100: ZEN_COLORS.neutral[800],
            200: ZEN_COLORS.neutral[700],
            700: ZEN_COLORS.neutral[200],
            800: ZEN_COLORS.neutral[100],
            900: ZEN_COLORS.neutral[50],
        },
    },
    isDark: true,
};

// ============================================================================
// SEMANTIC TOKENS (for easier usage in components)
// ============================================================================

export const SEMANTIC = {
    background: {
        primary: ZEN_COLORS.neutral[50],      // Main app background
        secondary: ZEN_COLORS.neutral[100],   // Elevated surfaces
        tertiary: ZEN_COLORS.white,           // Cards
    },

    text: {
        primary: ZEN_COLORS.neutral[800],
        secondary: ZEN_COLORS.neutral[600],
        disabled: ZEN_COLORS.neutral[400],
        inverse: ZEN_COLORS.white,
    },

    border: {
        default: ZEN_COLORS.neutral[200],
        strong: ZEN_COLORS.neutral[300],
        subtle: ZEN_COLORS.neutral[100],
    },

    interactive: {
        default: ZEN_COLORS.primary[500],
        hover: ZEN_COLORS.primary[600],
        pressed: ZEN_COLORS.primary[700],
        disabled: ZEN_COLORS.neutral[300],
    },

    premium: {
        gradient: [ZEN_COLORS.accent[400], ZEN_COLORS.primary[400]],
        badge: ZEN_COLORS.accent[400],
    },
};

// ============================================================================
// EXPORT DEFAULT THEME
// ============================================================================

export default lightTheme;

// ============================================================================
// HELPER: Get color by path
// ============================================================================

export function getColor(path: string): string {
    const keys = path.split('.');
    let value: any = ZEN_COLORS;

    for (const key of keys) {
        value = value[key];
        if (value === undefined) {
            console.warn(`Color path not found: ${path}`);
            return ZEN_COLORS.neutral[500];
        }
    }

    return value;
}

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/*
// In React Native component:

import { ZEN_COLORS, SPACING, RADIUS, SHADOWS, TYPOGRAPHY } from '@/constants/theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: ZEN_COLORS.neutral[50],
    padding: SPACING.md,
  },
  
  card: {
    backgroundColor: ZEN_COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.sm,
  },
  
  title: {
    fontFamily: TYPOGRAPHY.fontFamily.heading,
    fontSize: TYPOGRAPHY.sizes.h2,
    color: ZEN_COLORS.neutral[800],
  },
  
  primaryButton: {
    backgroundColor: ZEN_COLORS.primary[500],
    height: COMPONENTS.button.height.medium,
    paddingHorizontal: COMPONENTS.button.paddingHorizontal.medium,
    borderRadius: RADIUS.md,
  },
});
*/