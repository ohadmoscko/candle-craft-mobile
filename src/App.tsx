import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, SafeAreaView } from 'react-native';
// ייבוא מסך המחשבון
import { CalculatorScreen } from './src/features/calculator/CalculatorScreen';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <CalculatorScreen />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});