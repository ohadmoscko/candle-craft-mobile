/**
 * Button.tsx
 * Candle Craft - Atomic Component
 * 
 * A flexible, accessible button component that follows the Zen design system.
 * Supports multiple variants, sizes, and states.
 */

import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ViewStyle,
    TextStyle,
    ActivityIndicator,
    View,
} from 'react-native';
import { ZEN_COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS, COMPONENTS } from '../../constants/theme';

// ============================================================================
// TYPES
// ============================================================================

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger' | 'premium';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps {
    // Content
    children: React.ReactNode;

    // Appearance
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;

    // State
    disabled?: boolean;
    loading?: boolean;

    // Icons
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;

    // Behavior
    onPress?: () => void;
    onLongPress?: () => void;

    // Style overrides
    style?: ViewStyle;
    textStyle?: TextStyle;

    // Accessibility
    accessibilityLabel?: string;
    accessibilityHint?: string;
}

// ============================================================================
// COMPONENT
// ============================================================================

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    size = 'medium',
    fullWidth = false,
    disabled = false,
    loading = false,
    leftIcon,
    rightIcon,
    onPress,
    onLongPress,
    style,
    textStyle,
    accessibilityLabel,
    accessibilityHint,
}) => {
    // Compute styles based on props
    const containerStyle = [
        styles.base,
        styles[`${variant}Container`],
        styles[`${size}Container`],
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
    ];

    const labelStyle = [
        styles.text,
        styles[`${variant}Text`],
        styles[`${size}Text`],
        disabled && styles.disabledText,
        textStyle,
    ];

    // Loading spinner color
    const spinnerColor = variant === 'ghost' || variant === 'outline'
        ? ZEN_COLORS.primary[500]
        : ZEN_COLORS.white;

    return (
        <TouchableOpacity
            style={containerStyle}
            onPress={onPress}
            onLongPress={onLongPress}
            disabled={disabled || loading}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel || (typeof children === 'string' ? children : undefined)}
            accessibilityHint={accessibilityHint}
            accessibilityState={{
                disabled: disabled || loading,
                busy: loading,
            }}
        >
            {/* Left Icon */}
            {leftIcon && !loading && (
                <View style={styles.leftIcon}>{leftIcon}</View>
            )}

            {/* Loading Spinner */}
            {loading && (
                <ActivityIndicator
                    color={spinnerColor}
                    size={size === 'small' ? 'small' : 'small'}
                    style={styles.spinner}
                />
            )}

            {/* Label */}
            {!loading && (
                <Text style={labelStyle} numberOfLines={1}>
                    {children}
                </Text>
            )}

            {/* Right Icon */}
            {rightIcon && !loading && (
                <View style={styles.rightIcon}>{rightIcon}</View>
            )}
        </TouchableOpacity>
    );
};

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
    // Base styles
    base: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: RADIUS.md,
        paddingHorizontal: COMPONENTS.button.paddingHorizontal.medium,
        height: COMPONENTS.button.height.medium,
    },

    fullWidth: {
        width: '100%',
    },

    disabled: {
        opacity: 0.5,
    },

    // Text styles
    text: {
        fontFamily: TYPOGRAPHY.fontFamily.semibold,
        fontSize: TYPOGRAPHY.sizes.body,
        textAlign: 'center',
    },

    disabledText: {
        opacity: 0.7,
    },

    // Icons
    leftIcon: {
        marginRight: SPACING.sm,
    },

    rightIcon: {
        marginLeft: SPACING.sm,
    },

    spinner: {
        marginRight: SPACING.sm,
    },

    // ============================================================================
    // VARIANT STYLES
    // ============================================================================

    // Primary (Main CTA)
    primaryContainer: {
        backgroundColor: ZEN_COLORS.primary[500],
        ...SHADOWS.xs,
    },
    primaryText: {
        color: ZEN_COLORS.white,
    },

    // Secondary (Less emphasis)
    secondaryContainer: {
        backgroundColor: ZEN_COLORS.secondary[400],
        ...SHADOWS.xs,
    },
    secondaryText: {
        color: ZEN_COLORS.white,
    },

    // Ghost (Minimal)
    ghostContainer: {
        backgroundColor: 'transparent',
    },
    ghostText: {
        color: ZEN_COLORS.primary[500],
    },

    // Outline
    outlineContainer: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: ZEN_COLORS.primary[500],
    },
    outlineText: {
        color: ZEN_COLORS.primary[500],
    },

    // Danger (Delete, destructive actions)
    dangerContainer: {
        backgroundColor: ZEN_COLORS.status.error.main,
        ...SHADOWS.xs,
    },
    dangerText: {
        color: ZEN_COLORS.white,
    },

    // Premium (Pro features)
    premiumContainer: {
        backgroundColor: ZEN_COLORS.accent[400],
        ...SHADOWS.md,
    },
    premiumText: {
        color: ZEN_COLORS.white,
    },

    // ============================================================================
    // SIZE STYLES
    // ============================================================================

    // Small
    smallContainer: {
        height: COMPONENTS.button.height.small,
        paddingHorizontal: COMPONENTS.button.paddingHorizontal.small,
        borderRadius: RADIUS.sm,
    },
    smallText: {
        fontSize: TYPOGRAPHY.sizes.bodySmall,
    },

    // Medium (default)
    mediumContainer: {
        height: COMPONENTS.button.height.medium,
        paddingHorizontal: COMPONENTS.button.paddingHorizontal.medium,
    },
    mediumText: {
        fontSize: TYPOGRAPHY.sizes.body,
    },

    // Large
    largeContainer: {
        height: COMPONENTS.button.height.large,
        paddingHorizontal: COMPONENTS.button.paddingHorizontal.large,
        borderRadius: RADIUS.lg,
    },
    largeText: {
        fontSize: TYPOGRAPHY.sizes.h4,
    },
});

// ============================================================================
// EXPORTS
// ============================================================================

export default Button;

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/*
// Basic usage
<Button onPress={handlePress}>
  Calculate
</Button>

// With variant
<Button variant="secondary" onPress={handleSave}>
  Save Recipe
</Button>

// With size
<Button size="large" fullWidth onPress={handleSubmit}>
  Get Started
</Button>

// With icons
import { Ionicons } from '@expo/vector-icons';

<Button
  variant="outline"
  leftIcon={<Ionicons name="add" size={20} color={ZEN_COLORS.primary[500]} />}
  onPress={handleAdd}
>
  Add Wax Type
</Button>

// Loading state
<Button loading onPress={handleSubmit}>
  Calculating...
</Button>

// Premium button
<Button variant="premium" onPress={handleUpgrade}>
  Upgrade to Pro
</Button>

// Disabled
<Button disabled onPress={handlePress}>
  Not Available
</Button>
*/