import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SKIN_TONES = [
  { value: 'fair', label: 'Fair', color: '#FFE4C4' },
  { value: 'wheatish', label: 'Wheatish', color: '#DEB887' },
  { value: 'dusky', label: 'Dusky', color: '#A0826D' },
  { value: 'dark', label: 'Dark', color: '#6B4423' },
];

const BODY_TYPES = [
  { value: 'slim', label: 'Slim', icon: '|' },
  { value: 'average', label: 'Average', icon: '||' },
  { value: 'curvy', label: 'Curvy', icon: '|||' },
  { value: 'plus_size', label: 'Plus Size', icon: '||||' },
];

const FACIAL_FEATURES = [
  { value: 'north_indian', label: 'North Indian' },
  { value: 'south_indian', label: 'South Indian' },
  { value: 'east_indian', label: 'East Indian' },
  { value: 'northeast_indian', label: 'Northeast Indian' },
];

export default function ModelSelectionScreen({ onClose, onSave }) {
  const [selectedSkinTone, setSelectedSkinTone] = useState(null);
  const [selectedBodyType, setSelectedBodyType] = useState(null);
  const [selectedFacialFeatures, setSelectedFacialFeatures] = useState(null);

  const handleSave = () => {
    // Validate that all selections are made
    if (!selectedSkinTone || !selectedBodyType || !selectedFacialFeatures) {
      Alert.alert(
        'Incomplete Selection',
        'Please select all model characteristics before saving.',
        [{ text: 'OK' }]
      );
      return;
    }

    // Create selection object
    const selection = {
      skinTone: selectedSkinTone,
      bodyType: selectedBodyType,
      facialFeatures: selectedFacialFeatures,
    };

    // Call the onSave callback with the selection
    if (onSave) {
      onSave(selection);
    }

    // Close the screen
    onClose();
  };

  const renderSkinToneSelector = () => (
    <View style={styles.selectorSection}>
      <Text style={styles.sectionTitle}>Skin Tone</Text>
      <View style={styles.optionsContainer}>
        {SKIN_TONES.map((tone) => (
          <TouchableOpacity
            key={tone.value}
            style={[
              styles.skinToneOption,
              selectedSkinTone === tone.value && styles.selectedOption,
            ]}
            onPress={() => setSelectedSkinTone(tone.value)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.skinToneCircle,
                { backgroundColor: tone.color },
                selectedSkinTone === tone.value && styles.selectedCircle,
              ]}
            />
            <Text
              style={[
                styles.optionLabel,
                selectedSkinTone === tone.value && styles.selectedLabel,
              ]}
            >
              {tone.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderBodyTypeSelector = () => (
    <View style={styles.selectorSection}>
      <Text style={styles.sectionTitle}>Body Type</Text>
      <View style={styles.optionsContainer}>
        {BODY_TYPES.map((type) => (
          <TouchableOpacity
            key={type.value}
            style={[
              styles.bodyTypeOption,
              selectedBodyType === type.value && styles.selectedOption,
            ]}
            onPress={() => setSelectedBodyType(type.value)}
            activeOpacity={0.7}
          >
            <Text style={styles.bodyTypeIcon}>{type.icon}</Text>
            <Text
              style={[
                styles.optionLabel,
                selectedBodyType === type.value && styles.selectedLabel,
              ]}
            >
              {type.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderFacialFeaturesSelector = () => (
    <View style={styles.selectorSection}>
      <Text style={styles.sectionTitle}>Facial Features</Text>
      <View style={styles.optionsContainer}>
        {FACIAL_FEATURES.map((feature) => (
          <TouchableOpacity
            key={feature.value}
            style={[
              styles.facialFeatureOption,
              selectedFacialFeatures === feature.value && styles.selectedOption,
            ]}
            onPress={() => setSelectedFacialFeatures(feature.value)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.optionLabel,
                selectedFacialFeatures === feature.value && styles.selectedLabel,
              ]}
            >
              {feature.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderSelectedSummary = () => {
    if (!selectedSkinTone && !selectedBodyType && !selectedFacialFeatures) {
      return null;
    }

    return (
      <View style={styles.summarySection}>
        <Text style={styles.summaryTitle}>Your Selection</Text>
        <View style={styles.summaryContent}>
          {selectedSkinTone && (
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Skin Tone:</Text>
              <Text style={styles.summaryValue}>
                {SKIN_TONES.find((t) => t.value === selectedSkinTone)?.label}
              </Text>
            </View>
          )}
          {selectedBodyType && (
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Body Type:</Text>
              <Text style={styles.summaryValue}>
                {BODY_TYPES.find((t) => t.value === selectedBodyType)?.label}
              </Text>
            </View>
          )}
          {selectedFacialFeatures && (
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Facial Features:</Text>
              <Text style={styles.summaryValue}>
                {FACIAL_FEATURES.find((f) => f.value === selectedFacialFeatures)?.label}
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Model</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.description}>
          Choose the characteristics for your AI model
        </Text>

        {renderSkinToneSelector()}
        {renderBodyTypeSelector()}
        {renderFacialFeaturesSelector()}
        {renderSelectedSummary()}
      </ScrollView>

      {/* Footer with Save Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.saveButton,
            (!selectedSkinTone || !selectedBodyType || !selectedFacialFeatures) &&
              styles.saveButtonDisabled,
          ]}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Text style={styles.saveButtonText}>Save Selection</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  closeText: {
    fontSize: 24,
    color: '#333',
    width: 30,
  },
  placeholder: {
    width: 30,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  selectorSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  skinToneOption: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: '#f9f9f9',
    minWidth: 80,
  },
  skinToneCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  selectedCircle: {
    borderColor: '#007AFF',
    borderWidth: 3,
  },
  bodyTypeOption: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: '#f9f9f9',
    minWidth: 80,
  },
  bodyTypeIcon: {
    fontSize: 32,
    color: '#666',
    marginBottom: 8,
  },
  facialFeatureOption: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: '#f9f9f9',
    minWidth: '47%',
  },
  selectedOption: {
    borderColor: '#007AFF',
    backgroundColor: '#E3F2FD',
  },
  optionLabel: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  selectedLabel: {
    color: '#007AFF',
    fontWeight: '600',
  },
  summarySection: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#f0f8ff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 12,
  },
  summaryContent: {
    gap: 8,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: '#ccc',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
