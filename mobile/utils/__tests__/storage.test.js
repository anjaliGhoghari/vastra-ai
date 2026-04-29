import * as FileSystem from 'expo-file-system/legacy';
import { saveImages, loadImages, addImage, deleteImage, clearAllImages } from '../storage';

// Mock FileSystem
jest.mock('expo-file-system/legacy', () => ({
  documentDirectory: 'file://mock/',
  getInfoAsync: jest.fn(),
  deleteAsync: jest.fn(),
  writeAsStringAsync: jest.fn(),
  readAsStringAsync: jest.fn(),
}));

describe('Storage Utils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('saveImages', () => {
    it('should save images array to FileSystem', async () => {
      const images = ['image1.jpg', 'image2.jpg'];
      FileSystem.writeAsStringAsync.mockResolvedValue();

      const result = await saveImages(images);

      expect(result).toBe(true);
      expect(FileSystem.writeAsStringAsync).toHaveBeenCalledWith(
        'file://mock/vastra_images.json',
        JSON.stringify(images)
      );
    });

    it('should return false on error', async () => {
      FileSystem.writeAsStringAsync.mockRejectedValue(new Error('Storage error'));

      const result = await saveImages(['image1.jpg']);

      expect(result).toBe(false);
    });
  });

  describe('loadImages', () => {
    it('should load images from FileSystem', async () => {
      const images = ['image1.jpg', 'image2.jpg'];
      FileSystem.getInfoAsync.mockResolvedValue({ exists: true });
      FileSystem.readAsStringAsync.mockResolvedValue(JSON.stringify(images));
      
      // Mock file existence checks for images
      FileSystem.getInfoAsync.mockImplementation((path) => {
        if (path.includes('vastra_images.json')) {
          return Promise.resolve({ exists: true });
        }
        return Promise.resolve({ exists: true });
      });

      const result = await loadImages();

      expect(result).toEqual(images);
    });

    it('should return empty array when no data exists', async () => {
      FileSystem.getInfoAsync.mockResolvedValue({ exists: false });

      const result = await loadImages();

      expect(result).toEqual([]);
    });

    it('should filter out non-existent images', async () => {
      const images = ['image1.jpg', 'image2.jpg', 'image3.jpg'];
      
      FileSystem.getInfoAsync.mockImplementation((path) => {
        if (path.includes('vastra_images.json')) {
          return Promise.resolve({ exists: true });
        }
        if (path === 'image2.jpg') {
          return Promise.resolve({ exists: false });
        }
        return Promise.resolve({ exists: true });
      });
      
      FileSystem.readAsStringAsync.mockResolvedValue(JSON.stringify(images));
      FileSystem.writeAsStringAsync.mockResolvedValue();

      const result = await loadImages();

      expect(result).toEqual(['image1.jpg', 'image3.jpg']);
    });
  });

  describe('addImage', () => {
    it('should add new image to beginning of array', async () => {
      const existingImages = ['image1.jpg', 'image2.jpg'];
      
      FileSystem.getInfoAsync.mockImplementation((path) => {
        if (path.includes('vastra_images.json')) {
          return Promise.resolve({ exists: true });
        }
        return Promise.resolve({ exists: true });
      });
      
      FileSystem.readAsStringAsync.mockResolvedValue(JSON.stringify(existingImages));
      FileSystem.writeAsStringAsync.mockResolvedValue();

      const result = await addImage('image3.jpg');

      expect(result).toEqual(['image3.jpg', 'image1.jpg', 'image2.jpg']);
    });
  });

  describe('deleteImage', () => {
    it('should remove image from storage and delete file', async () => {
      const images = ['image1.jpg', 'image2.jpg', 'image3.jpg'];
      
      FileSystem.getInfoAsync.mockImplementation((path) => {
        if (path.includes('vastra_images.json')) {
          return Promise.resolve({ exists: true });
        }
        return Promise.resolve({ exists: true });
      });
      
      FileSystem.readAsStringAsync.mockResolvedValue(JSON.stringify(images));
      FileSystem.writeAsStringAsync.mockResolvedValue();
      FileSystem.deleteAsync.mockResolvedValue();

      const result = await deleteImage('image2.jpg');

      expect(result).toEqual(['image1.jpg', 'image3.jpg']);
      expect(FileSystem.deleteAsync).toHaveBeenCalledWith('image2.jpg', { idempotent: true });
    });

    it('should handle non-existent file gracefully', async () => {
      const images = ['image1.jpg'];
      
      FileSystem.getInfoAsync.mockImplementation((path) => {
        if (path.includes('vastra_images.json')) {
          return Promise.resolve({ exists: true });
        }
        return Promise.resolve({ exists: false });
      });
      
      FileSystem.readAsStringAsync.mockResolvedValue(JSON.stringify(images));
      FileSystem.writeAsStringAsync.mockResolvedValue();

      const result = await deleteImage('image1.jpg');

      expect(result).toEqual([]);
      expect(FileSystem.deleteAsync).not.toHaveBeenCalled();
    });
  });

  describe('clearAllImages', () => {
    it('should remove all images from storage', async () => {
      FileSystem.getInfoAsync.mockResolvedValue({ exists: true });
      FileSystem.deleteAsync.mockResolvedValue();

      const result = await clearAllImages();

      expect(result).toBe(true);
      expect(FileSystem.deleteAsync).toHaveBeenCalled();
    });
  });
});
