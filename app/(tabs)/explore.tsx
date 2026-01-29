// app/(tabs)/explore.tsx - AI Recipe Generator
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Platform,
  Alert,
} from 'react-native';
import { generateRecipe } from '@/src/services/gemini';
import { CandleRecipe, WaxType } from '@/src/types';
import { Sparkles, Flame, Thermometer, Clock, AlertTriangle } from 'lucide-react-native';

export default function ExploreScreen() {
  const [waxType, setWaxType] = useState<WaxType>('soy');
  const [containerSize, setContainerSize] = useState('200');
  const [quantity, setQuantity] = useState('1');
  const [scent, setScent] = useState('');
  const [vibe, setVibe] = useState('');
  const [loading, setLoading] = useState(false);
  const [recipe, setRecipe] = useState<CandleRecipe | null>(null);

  const waxTypes: { value: WaxType; label: string; emoji: string }[] = [
    { value: 'soy', label: 'Soy', emoji: '🌱' },
    { value: 'paraffin', label: 'Paraffin', emoji: '🕯️' },
    { value: 'beeswax', label: 'Beeswax', emoji: '🐝' },
    { value: 'coconut', label: 'Coconut', emoji: '🥥' },
    { value: 'palm', label: 'Palm', emoji: '🌴' },
  ];

  const handleGenerate = async () => {
    if (!scent.trim()) {
      Alert.alert('Missing Information', 'Please enter a scent for your candle');
      return;
    }

    setLoading(true);
    try {
      const result = await generateRecipe(
        waxType,
        Number(containerSize) || 200,
        Number(quantity) || 1,
        scent,
        vibe,
        'metric'
      );
      setRecipe(result);
    } catch (error) {
      Alert.alert(
        'Recipe Generation',
        error instanceof Error ? error.message : 'Failed to generate recipe. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Sparkles size={40} color="#9B59B6" />
        <Text style={styles.headerTitle}>AI Recipe Generator</Text>
        <Text style={styles.headerSubtitle}>Let AI create the perfect candle recipe for you</Text>
      </View>

      {/* Wax Type Selection */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Select Wax Type</Text>
        <View style={styles.waxTypeContainer}>
          {waxTypes.map((type) => (
            <TouchableOpacity
              key={type.value}
              style={[
                styles.waxTypeButton,
                waxType === type.value && styles.waxTypeButtonActive,
              ]}
              onPress={() => setWaxType(type.value)}
            >
              <Text style={styles.waxTypeEmoji}>{type.emoji}</Text>
              <Text
                style={[
                  styles.waxTypeText,
                  waxType === type.value && styles.waxTypeTextActive,
                ]}
              >
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Container Size */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Container Size</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={containerSize}
            onChangeText={setContainerSize}
            placeholder="200"
          />
          <Text style={styles.unit}>ml</Text>
        </View>
      </View>

      {/* Quantity */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Number of Candles</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={quantity}
            onChangeText={setQuantity}
            placeholder="1"
          />
          <Text style={styles.unit}>candles</Text>
        </View>
      </View>

      {/* Scent */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Scent / Fragrance</Text>
        <TextInput
          style={[styles.input, styles.textInput]}
          value={scent}
          onChangeText={setScent}
          placeholder="e.g., Lavender, Vanilla, Ocean Breeze"
          placeholderTextColor="#95A5A6"
        />
      </View>

      {/* Vibe (Optional) */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Vibe (Optional)</Text>
        <TextInput
          style={[styles.input, styles.textInput]}
          value={vibe}
          onChangeText={setVibe}
          placeholder="e.g., Relaxing, Energizing, Romantic"
          placeholderTextColor="#95A5A6"
        />
      </View>

      {/* Generate Button */}
      <TouchableOpacity
        style={[styles.generateButton, loading && styles.generateButtonDisabled]}
        onPress={handleGenerate}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <>
            <Sparkles size={20} color="white" />
            <Text style={styles.generateButtonText}>Generate Recipe</Text>
          </>
        )}
      </TouchableOpacity>

      {/* Recipe Display */}
      {recipe && (
        <View style={styles.recipeCard}>
          <Text style={styles.recipeName}>{recipe.name}</Text>
          {recipe.description && (
            <Text style={styles.recipeDescription}>{recipe.description}</Text>
          )}

          {/* Measurements */}
          <View style={styles.measurementsContainer}>
            <Text style={styles.sectionTitle}>📏 Measurements</Text>
            <View style={styles.measurementRow}>
              <Text style={styles.measurementLabel}>Wax Amount:</Text>
              <Text style={styles.measurementValue}>{recipe.waxAmount}g</Text>
            </View>
            <View style={styles.measurementRow}>
              <Text style={styles.measurementLabel}>Fragrance Oil:</Text>
              <Text style={styles.measurementValue}>{recipe.scentAmount}g</Text>
            </View>
            <View style={styles.measurementRow}>
              <Text style={styles.measurementLabel}>Wick Size:</Text>
              <Text style={styles.measurementValue}>{recipe.wickSize}</Text>
            </View>
          </View>

          {/* Temperatures */}
          <View style={styles.temperaturesContainer}>
            <Text style={styles.sectionTitle}>🌡️ Temperatures</Text>
            <View style={styles.tempRow}>
              <Thermometer size={18} color="#E74C3C" />
              <Text style={styles.tempLabel}>Melt:</Text>
              <Text style={styles.tempValue}>{recipe.meltTemp}°F</Text>
            </View>
            <View style={styles.tempRow}>
              <Thermometer size={18} color="#3498DB" />
              <Text style={styles.tempLabel}>Pour:</Text>
              <Text style={styles.tempValue}>{recipe.pourTemp}°F</Text>
            </View>
            <View style={styles.tempRow}>
              <Clock size={18} color="#F39C12" />
              <Text style={styles.tempLabel}>Cure:</Text>
              <Text style={styles.tempValue}>{recipe.cureTime} days</Text>
            </View>
          </View>

          {/* Safety Tips */}
          {recipe.safety && recipe.safety.length > 0 && (
            <View style={styles.safetyContainer}>
              <View style={styles.safetyHeader}>
                <AlertTriangle size={20} color="#E74C3C" />
                <Text style={styles.sectionTitle}>Safety Guidelines</Text>
              </View>
              {recipe.safety.map((tip, index) => (
                <Text key={index} style={styles.safetyText}>
                  • {tip}
                </Text>
              ))}
            </View>
          )}

          {/* Tips */}
          {recipe.tips && recipe.tips.length > 0 && (
            <View style={styles.tipsContainer}>
              <Text style={styles.sectionTitle}>💡 Pro Tips</Text>
              {recipe.tips.map((tip, index) => (
                <Text key={index} style={styles.tipText}>
                  • {tip}
                </Text>
              ))}
            </View>
          )}
        </View>
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>Powered by AI ✨</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    marginTop: 4,
    textAlign: 'center',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 12,
  },
  waxTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  waxTypeButton: {
    flex: 1,
    minWidth: '30%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E1E8ED',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  waxTypeButtonActive: {
    borderColor: '#9B59B6',
    backgroundColor: '#F4ECF7',
  },
  waxTypeEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  waxTypeText: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  waxTypeTextActive: {
    color: '#9B59B6',
    fontWeight: '700',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E1E8ED',
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8F9FA',
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
    paddingVertical: 14,
  },
  textInput: {
    borderWidth: 2,
    borderColor: '#E1E8ED',
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8F9FA',
  },
  unit: {
    fontSize: 16,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  generateButton: {
    backgroundColor: '#9B59B6',
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#9B59B6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  generateButtonDisabled: {
    opacity: 0.6,
  },
  generateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  recipeCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginTop: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  recipeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
    textAlign: 'center',
  },
  recipeDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  measurementsContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 12,
  },
  measurementRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  measurementLabel: {
    fontSize: 15,
    color: '#7F8C8D',
  },
  measurementValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2C3E50',
  },
  temperaturesContainer: {
    backgroundColor: '#FFF9F0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 8,
  },
  tempLabel: {
    fontSize: 15,
    color: '#7F8C8D',
    flex: 1,
  },
  tempValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2C3E50',
  },
  safetyContainer: {
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  safetyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  safetyText: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 6,
    lineHeight: 20,
  },
  tipsContainer: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
  },
  tipText: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 6,
    lineHeight: 20,
  },
  footer: {
    alignItems: 'center',
    marginTop: 30,
  },
  footerText: {
    fontSize: 12,
    color: '#95A5A6',
  },
});