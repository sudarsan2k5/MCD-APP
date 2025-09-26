import { IconSymbol } from '@/components/ui/IconSymbol';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Category {
  id: string;
  title: string;
  icon: any;
  color: string;
}

const categories: Category[] = [
  {
    id: 'electricity',
    title: 'Electricity',
    icon: require('@/assets/images/light-bulb.png'),
    color: '#FCD34D',
  },
  {
    id: 'road',
    title: 'Road',
    icon: require('@/assets/images/pothole.png'),
    color: '#60A5FA',
  },
  {
    id: 'water',
    title: 'Water',
    icon: require('@/assets/images/tap.png'),
    color: '#34D399',
  },
  {
    id: 'swachhta',
    title: 'Swachhta',
    icon: require('@/assets/images/recycle-bin.png'),
    color: '#F87171',
  },
  {
    id: 'sewage',
    title: 'Sewage',
    icon: require('@/assets/images/sewer.png'),
    color: '#A78BFA',
  },
  {
    id: 'other',
    title: 'Other Options',
    icon: require('@/assets/images/photo-camera.png'),
    color: '#6B7280',
  },
];

function CreateComplaintScreen() {
  const router = useRouter();
  const { category } = useLocalSearchParams();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [markerPosition, setMarkerPosition] = useState<{latitude: number, longitude: number} | null>(null);
  const [loading, setLoading] = useState(false);
  const [addressLoading, setAddressLoading] = useState(false);

  useEffect(() => {
    getCurrentLocation();
    
    // Pre-select category if passed as parameter
    if (category && typeof category === 'string') {
      const preselectedCategory = categories.find(cat => cat.id === category);
      if (preselectedCategory) {
        setSelectedCategory(preselectedCategory);
      }
    }
  }, [category]);

  const updateAddressFromCoordinates = async (latitude: number, longitude: number) => {
    try {
      const addressResult = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (addressResult.length > 0) {
        const addr = addressResult[0];
        const fullAddress = `${addr.street || ''} ${addr.streetNumber || ''}, ${
          addr.district || ''
        }, ${addr.city || ''}, ${addr.region || ''}, ${addr.country || ''}, ${
          addr.postalCode || ''
        }`.replace(/,\s*,/g, ',').replace(/^,\s*/, '').replace(/,\s*$/, '');
        
        setAddress(fullAddress);
      }
    } catch (error) {
      console.error('Error getting address:', error);
    }
  };

  const getCurrentLocation = async () => {
    setAddressLoading(true);
    try {
      // Request permissions
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Permission to access location was denied');
        setAddressLoading(false);
        return;
      }

      // Get current location
      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);
      
      // Set initial marker position
      setMarkerPosition({
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      });

      // Reverse geocode to get address
      await updateAddressFromCoordinates(
        currentLocation.coords.latitude,
        currentLocation.coords.longitude
      );
    } catch (error) {
      console.error('Error getting location:', error);
      Alert.alert('Error', 'Failed to get current location');
    } finally {
      setAddressLoading(false);
    }
  };

  const handleMarkerDragEnd = async (coordinate: { latitude: number; longitude: number }) => {
    setMarkerPosition(coordinate);
    setAddressLoading(true);
    await updateAddressFromCoordinates(coordinate.latitude, coordinate.longitude);
    setAddressLoading(false);
  };

  const handleImagePicker = () => {
    Alert.alert(
      'Select Image',
      'Choose how to add a photo',
      [
        { text: 'Camera', onPress: openCamera },
        { text: 'Gallery', onPress: openGallery },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (permission.granted) {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
      }
    } else {
      Alert.alert('Permission denied', 'Camera permission is required');
    }
  };

  const openGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.granted) {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
      }
    } else {
      Alert.alert('Permission denied', 'Media library permission is required');
    }
  };

  const handleSubmit = async () => {
    if (!selectedCategory) {
      Alert.alert('Error', 'Please select a category');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return;
    }
    if (!address.trim() || !markerPosition) {
      Alert.alert('Error', 'Please ensure location is selected on the map');
      return;
    }

    setLoading(true);
    try {
      // TODO: Implement actual API call to submit complaint
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call
      
      Alert.alert(
        'Success',
        'Your complaint has been submitted successfully!',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      console.error('Error submitting complaint:', error);
      Alert.alert('Error', 'Failed to submit complaint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create New Complaint</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Image Upload Section */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.imageUpload} onPress={handleImagePicker}>
            {selectedImage ? (
              <Image source={{ uri: selectedImage }} style={styles.uploadedImage} />
            ) : (
              <>
                <View style={styles.imagePlaceholder}>
                  <Image
                    source={require('@/assets/images/photo-camera.png')}
                    style={styles.placeholderIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.cameraButton}>
                  <IconSymbol name="camera.fill" size={20} color="white" />
                </View>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Category Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Category</Text>
          <TouchableOpacity
            style={styles.categorySelector}
            onPress={() => setShowCategoryPicker(!showCategoryPicker)}
          >
            <Text style={[styles.categoryText, !selectedCategory && styles.placeholderText]}>
              {selectedCategory ? selectedCategory.title : 'Select Category'}
            </Text>
            <IconSymbol name="chevron.right" size={16} color="#9CA3AF" />
          </TouchableOpacity>

          {showCategoryPicker && (
            <View style={styles.categoryList}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={styles.categoryItem}
                  onPress={() => {
                    setSelectedCategory(category);
                    setShowCategoryPicker(false);
                  }}
                >
                  <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                    <Image source={category.icon} style={styles.categoryIconImage} />
                  </View>
                  <Text style={styles.categoryItemText}>{category.title}</Text>
                  {selectedCategory?.id === category.id && (
                    <IconSymbol name="checkmark" size={16} color="#10B981" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Address Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Complaint Address</Text>
          <View style={styles.addressContainer}>
            {addressLoading ? (
              <ActivityIndicator size="small" color="#4F46E5" />
            ) : (
              <Text style={styles.addressText}>{address || 'Getting location...'}</Text>
            )}
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <TextInput
            style={styles.descriptionInput}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe your complaint in detail..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Location Details Section */}
        {markerPosition && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📍 Precise Location Details</Text>
            <Text style={styles.locationInstructions}>
              ✅ GPS coordinates captured and ready for submission
            </Text>
            
            <View style={styles.locationContainer}>
              <View style={styles.coordinateRow}>
                <Text style={styles.coordinateLabel}>Latitude:</Text>
                <Text style={styles.coordinateValue}>{markerPosition.latitude.toFixed(6)}</Text>
              </View>
              
              <View style={styles.coordinateRow}>
                <Text style={styles.coordinateLabel}>Longitude:</Text>
                <Text style={styles.coordinateValue}>{markerPosition.longitude.toFixed(6)}</Text>
              </View>
              
              <View style={styles.accuracyInfo}>
                <Text style={styles.accuracyText}>🎯 High precision GPS coordinates</Text>
                <Text style={styles.mapNote}>
                  🗺️ Interactive maps coming in future updates
                </Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.refreshLocationButton}
              onPress={getCurrentLocation}
            >
              <Text style={styles.refreshLocationText}>🔄 Update Current Location</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            <Text style={styles.submitButtonText}>Submit Complaint</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    backgroundColor: '#4F46E5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  imageUpload: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderIcon: {
    width: 60,
    height: 60,
    opacity: 0.5,
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: '#4F46E5',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categorySelector: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryText: {
    fontSize: 16,
    color: '#1F2937',
  },
  placeholderText: {
    color: '#9CA3AF',
  },
  categoryList: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  categoryIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryIconImage: {
    width: 16,
    height: 16,
  },
  categoryItemText: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  addressContainer: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    minHeight: 60,
    justifyContent: 'center',
  },
  addressText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  descriptionInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontSize: 16,
    color: '#1F2937',
    minHeight: 100,
  },
  submitButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  locationInstructions: {
    fontSize: 14,
    color: '#059669',
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: '500',
  },
  locationContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  coordinateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  coordinateLabel: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  coordinateValue: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  accuracyInfo: {
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  accuracyText: {
    fontSize: 14,
    color: '#059669',
    textAlign: 'center',
    marginBottom: 6,
    fontWeight: '500',
  },
  mapNote: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  refreshLocationButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  refreshLocationText: {
    fontSize: 14,
    color: 'white',
    fontWeight: '600',
  },
});

export default CreateComplaintScreen;
