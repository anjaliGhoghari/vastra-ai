import * as FileSystem from 'expo-file-system/legacy';

const STORAGE_FILE = `${FileSystem.documentDirectory}vastra_images.json`;

/**
 * Save images array to persistent storage using FileSystem
 */
export const saveImages = async (images) => {
  try {
    const jsonValue = JSON.stringify(images);
    await FileSystem.writeAsStringAsync(STORAGE_FILE, jsonValue);
    return true;
  } catch (error) {
    console.error('Error saving images:', error);
    return false;
  }
};

/**
 * Load images array from persistent storage
 */
export const loadImages = async () => {
  try {
    const fileInfo = await FileSystem.getInfoAsync(STORAGE_FILE);
    if (fileInfo.exists) {
      const jsonValue = await FileSystem.readAsStringAsync(STORAGE_FILE);
      const images = JSON.parse(jsonValue);
      // Verify that image files still exist
      const validImages = await verifyImages(images);
      // Update storage if some images were removed
      if (validImages.length !== images.length) {
        await saveImages(validImages);
      }
      return validImages;
    }
    return [];
  } catch (error) {
    console.error('Error loading images:', error);
    return [];
  }
};

/**
 * Add a new image to storage
 */
export const addImage = async (imageUri) => {
  try {
    const images = await loadImages();
    const updatedImages = [imageUri, ...images]; // Add to beginning
    await saveImages(updatedImages);
    return updatedImages;
  } catch (error) {
    console.error('Error adding image:', error);
    return null;
  }
};

/**
 * Delete an image from storage and filesystem
 */
export const deleteImage = async (imageUri) => {
  try {
    // Remove from storage array
    const images = await loadImages();
    const updatedImages = images.filter((uri) => uri !== imageUri);
    await saveImages(updatedImages);

    // Delete the actual file
    const fileInfo = await FileSystem.getInfoAsync(imageUri);
    if (fileInfo.exists) {
      await FileSystem.deleteAsync(imageUri, { idempotent: true });
    }

    return updatedImages;
  } catch (error) {
    console.error('Error deleting image:', error);
    return null;
  }
};

/**
 * Verify that image files still exist on filesystem
 */
const verifyImages = async (images) => {
  const validImages = [];
  
  for (const imageUri of images) {
    try {
      const fileInfo = await FileSystem.getInfoAsync(imageUri);
      if (fileInfo.exists) {
        validImages.push(imageUri);
      }
    } catch (error) {
      console.error('Error verifying image:', imageUri, error);
    }
  }
  
  return validImages;
};

/**
 * Clear all images from storage (for testing/debugging)
 */
export const clearAllImages = async () => {
  try {
    const fileInfo = await FileSystem.getInfoAsync(STORAGE_FILE);
    if (fileInfo.exists) {
      await FileSystem.deleteAsync(STORAGE_FILE);
    }
    return true;
  } catch (error) {
    console.error('Error clearing images:', error);
    return false;
  }
};

/**
 * Get total number of stored images
 */
export const getImageCount = async () => {
  try {
    const images = await loadImages();
    return images.length;
  } catch (error) {
    console.error('Error getting image count:', error);
    return 0;
  }
};
