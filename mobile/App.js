import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView, Modal } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CameraScreen from './components/CameraScreen';
import GalleryScreen from './components/GalleryScreen';
import ModelSelectionScreen from './components/ModelSelectionScreen';
import { loadImages, addImage, deleteImage } from './utils/storage';

export default function App() {
  const [showCamera, setShowCamera] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showModelSelection, setShowModelSelection] = useState(false);
  const [capturedImages, setCapturedImages] = useState([]);
  const [modelSelection, setModelSelection] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load images from persistent storage on app start
  useEffect(() => {
    loadStoredImages();
  }, []);

  const loadStoredImages = async () => {
    try {
      const images = await loadImages();
      setCapturedImages(images);
    } catch (error) {
      console.error('Error loading images:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCapture = async (imageUri) => {
    try {
      const updatedImages = await addImage(imageUri);
      if (updatedImages) {
        setCapturedImages(updatedImages);
      }
    } catch (error) {
      console.error('Error saving captured image:', error);
    }
  };

  const handleDeleteImage = async (imageUri) => {
    try {
      const updatedImages = await deleteImage(imageUri);
      if (updatedImages) {
        setCapturedImages(updatedImages);
      }
    } catch (error) {
      console.error('Error deleting image:', error);
    }
  };

  const handleSaveModelSelection = (selection) => {
    setModelSelection(selection);
    console.log('Model selection saved:', selection);
    // In a real app, you would save this to AsyncStorage or send to backend
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <StatusBar style="auto" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar style="auto" />
        
        <Text style={styles.title}>Vastra AI</Text>
        <Text style={styles.subtitle}>AI Model Generator for Fashion</Text>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => setShowCamera(true)}
          >
            <Text style={styles.buttonText}>📷 Capture Product</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.button}
            onPress={() => setShowModelSelection(true)}
          >
            <Text style={styles.buttonText}>👤 Select Model</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.button}
            onPress={() => setShowGallery(true)}
          >
            <Text style={styles.buttonText}>🖼️ View Gallery</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>⚙️ Settings</Text>
          </TouchableOpacity>
        </View>
        
        {capturedImages.length > 0 && (
          <View style={styles.galleryContainer}>
            <Text style={styles.galleryTitle}>Recent Captures ({capturedImages.length})</Text>
            <ScrollView horizontal style={styles.gallery}>
              {capturedImages.slice(0, 10).map((uri, index) => (
                <TouchableOpacity 
                  key={index}
                  onPress={() => setShowGallery(true)}
                >
                  <Image 
                    source={{ uri }} 
                    style={styles.thumbnail}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
        
        {modelSelection && (
          <View style={styles.modelSelectionContainer}>
            <Text style={styles.modelSelectionTitle}>Selected Model</Text>
            <View style={styles.modelSelectionDetails}>
              <Text style={styles.modelSelectionText}>
                {modelSelection.skinTone} • {modelSelection.bodyType} • {modelSelection.facialFeatures.replace('_', ' ')}
              </Text>
            </View>
          </View>
        )}
        
        <Text style={styles.footer}>
          {capturedImages.length > 0 
            ? `${capturedImages.length} product${capturedImages.length > 1 ? 's' : ''} captured` 
            : 'Ready to start!'}
        </Text>

        <Modal
          visible={showCamera}
          animationType="slide"
          presentationStyle="fullScreen"
        >
          <CameraScreen 
            onClose={() => setShowCamera(false)}
            onCapture={handleCapture}
          />
        </Modal>

        <Modal
          visible={showGallery}
          animationType="slide"
          presentationStyle="fullScreen"
        >
          <GalleryScreen 
            images={capturedImages}
            onClose={() => setShowGallery(false)}
            onDeleteImage={handleDeleteImage}
          />
        </Modal>

        <Modal
          visible={showModelSelection}
          animationType="slide"
          presentationStyle="fullScreen"
        >
          <ModelSelectionScreen 
            onClose={() => setShowModelSelection(false)}
            onSave={handleSaveModelSelection}
          />
        </Modal>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  galleryContainer: {
    width: '100%',
    maxWidth: 300,
    marginTop: 20,
  },
  galleryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  gallery: {
    flexDirection: 'row',
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: '#f0f0f0',
  },
  footer: {
    marginTop: 40,
    color: '#999',
    fontSize: 14,
  },
  modelSelectionContainer: {
    width: '100%',
    maxWidth: 300,
    marginTop: 20,
    padding: 16,
    backgroundColor: '#f0f8ff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  modelSelectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 8,
  },
  modelSelectionDetails: {
    flexDirection: 'row',
  },
  modelSelectionText: {
    fontSize: 13,
    color: '#333',
    textTransform: 'capitalize',
  },
});
