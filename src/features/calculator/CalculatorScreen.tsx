import React from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView } from 'react-native';
import { useCandleStore } from './useCandleCalculation';

export const CalculatorScreen = () => {
  const { containerVolume, setContainerVolume, foPercentage, setFoPercentage, candleCount, setCandleCount, result } = useCandleStore();

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.header}>מחשבון נרות 🕯️</Text>
      
      <View style={styles.card}>
        <Text style={styles.label}>נפח הכלי (מ"ל)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={containerVolume.toString()} onChangeText={(t) => setContainerVolume(Number(t) || 0)} />
        
        <Text style={styles.label}>אחוז ריח (%)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={foPercentage.toString()} onChangeText={(t) => setFoPercentage(Number(t) || 0)} />
        
        <Text style={styles.label}>מספר נרות</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={candleCount.toString()} onChangeText={(t) => setCandleCount(Number(t) || 0)} />
      </View>

      <View style={[styles.card, styles.resultCard]}>
        <Text style={styles.resultTitle}>תוצאות:</Text>
        <View style={styles.row}><Text style={styles.val}>{result.waxWeight} גרם</Text><Text style={styles.lbl}>שעווה:</Text></View>
        <View style={styles.row}><Text style={styles.val}>{result.foWeight} גרם</Text><Text style={styles.lbl}>שמן ריח:</Text></View>
        <View style={styles.divider} />
        <View style={styles.row}><Text style={styles.totalVal}>{result.totalWeight} גרם</Text><Text style={styles.totalLbl}>סה"כ:</Text></View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  header: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginVertical: 20, color: '#333' },
  card: { backgroundColor: 'white', borderRadius: 12, padding: 20, marginBottom: 20, elevation: 2 },
  label: { fontSize: 16, color: '#666', marginBottom: 5, textAlign: 'right' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 18, marginBottom: 15, textAlign: 'right' },
  resultCard: { backgroundColor: '#e6f7ff', borderColor: '#91d5ff', borderWidth: 1 },
  resultTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  lbl: { fontSize: 18, color: '#333' },
  val: { fontSize: 18, fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: '#b3e0ff', marginVertical: 10 },
  totalLbl: { fontSize: 20, fontWeight: 'bold', color: '#0050b3' },
  totalVal: { fontSize: 20, fontWeight: 'bold', color: '#0050b3' },
});