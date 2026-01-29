// src/components/atoms/Button.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View, TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger';
    isLoading?: boolean;
    label: string;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', isLoading, label, style, disabled, ...props }) => {
    const bgColors = { primary: '#4f46e5', secondary: '#f3f4f6', outline: 'transparent', danger: '#dc2626' };
    const textColors = { primary: '#fff', secondary: '#111827', outline: '#374151', danger: '#fff' };

    return (
        <TouchableOpacity
            style={[styles.base, { backgroundColor: bgColors[variant], borderWidth: variant === 'outline' ? 1 : 0 }, style]}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? <ActivityIndicator color={textColors[variant]} /> :
                <Text style={[styles.text, { color: textColors[variant] }]}>{label}</Text>}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    base: { padding: 12, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginVertical: 5 },
    text: { fontWeight: '600', fontSize: 16 }
});