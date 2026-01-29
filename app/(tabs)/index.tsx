import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen() {
  const [volume, setVolume] = useState('200');
  const [fragrance, setFragrance] = useState('8');
  const [count, setCount] = useState('1');

  const v = parseFloat(volume) || 0;
  const f = parseFloat(fragrance) || 0;
  const c = parseInt(count) || 0;

  const totalWeight = v * 0.9 * c;
  const fragranceWeight = totalWeight * (f / 100);
  const waxWeight = totalWeight - fragranceWeight;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🕯️ Candle Calculator</Text>
      
      <View style={styles.inputGroup}>
        <Text>Container Volume (ml):</Text>
        <TextInput 
          style={styles.input} 
          value={volume} 
          onChangeText={setVolume} 
          keyboardType="numeric" 
          placeholder="200"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text>Fragrance Oil (%):</Text>
        <TextInput 
          style={styles.input} 
          value={fragrance} 
          onChangeText={setFragrance} 
          keyboardType="numeric" 
          placeholder="8"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text>Number of Candles:</Text>
        <TextInput 
          style={styles.input} 
          value={count} 
          onChangeText={setCount} 
          keyboardType="numeric" 
          placeholder="1"
        />
      </View>

      <View style={styles.resultBox}>
        <Text style={styles.resultText}>Wax Needed: {waxWeight.toFixed(1)}g</Text>
        <Text style={styles.resultText}>Fragrance Needed: {fragranceWeight.toFixed(1)}g</Text>
        <Text style={styles.totalText}>Total Weight: {totalWeight.toFixed(1)}g</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', marginTop: 40 },
  inputGroup: { marginBottom: 15 },
  input: { borderBottomWidth: 1, borderColor: '#ccc', padding: 5, fontSize: 18 },
  resultBox: { marginTop: 30, padding: 20, backgroundColor: '#f9f9f9', borderRadius: 10 },
  resultText: { fontSize: 18, marginBottom: 10 },
  totalText: { fontSize: 20, fontWeight: 'bold', color: '#6200ee' }
});
