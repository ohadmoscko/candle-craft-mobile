import React from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { useCandleCalculation, useFormattedResults } from './hooks/useCandleCalculation';
import { Button } from '../../components/atoms/Button';

export const CalculatorScreen = () => {
    const [state, actions] = useCandleCalculation();
    const results = useFormattedResults(state.result, state.weightUnit);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Candle Craft 🕯️</Text>

                {/* Inputs */}
                <View style={styles.card}>
                    <Text style={styles.label}>Container Size (oz)</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={state.containerSize.toString()}
                        onChangeText={(text) => actions.setContainerSize(Number(text))}
                    />

                    <Text style={styles.label}>Fragrance Load (%)</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={state.fragrancePercentage.toString()}
                        onChangeText={(text) => actions.setFragrancePercentage(Number(text))}
                    />

                    <Button
                        label={state.isCalculating ? "Calculating..." : "Calculate Recipe"}
                        onPress={actions.calculate}
                        isLoading={state.isCalculating}
                    />
                </View>

                {/* Results */}
                {results && (
                    <View style={[styles.card, styles.resultCard]}>
                        <Text style={styles.resultTitle}>Results</Text>
                        <View style={styles.row}><Text>Wax Needed:</Text><Text style={styles.bold}>{results.wax}</Text></View>
                        <View style={styles.row}><Text>Fragrance Oil:</Text><Text style={styles.bold}>{results.fragrance}</Text></View>
                        <View style={styles.row}><Text>Safety Check:</Text><Text>{results.fragrancePercentage}</Text></View>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    scrollContent: { padding: 20 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#334155', marginBottom: 20, textAlign: 'center' },
    card: { backgroundColor: 'white', padding: 16, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 2, marginBottom: 16 },
    label: { fontSize: 14, color: '#64748b', marginBottom: 6 },
    input: { borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 8, padding: 12, fontSize: 16, marginBottom: 16 },
    resultCard: { backgroundColor: '#eff6ff', borderColor: '#bfdbfe', borderWidth: 1 },
    resultTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1e40af' },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    bold: { fontWeight: 'bold' }
});