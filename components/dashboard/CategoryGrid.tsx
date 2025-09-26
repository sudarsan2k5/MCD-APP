import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CategoryItem {
  id: string;
  title: string;
  icon: ImageSourcePropType;
  color: string;
}

interface CategoryGridProps {
  onCategoryPress?: (categoryId: string) => void;
}

const categories: CategoryItem[] = [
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
    icon: require('@/assets/images/menu.png'),
    color: '#6B7280',
  },
];

export default function CategoryGrid({ onCategoryPress }: CategoryGridProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Category</Text>
      <View style={styles.grid}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={styles.categoryItem}
            onPress={() => onCategoryPress?.(category.id)}
          >
            <View style={[styles.iconContainer, { backgroundColor: category.color }]}>
              <Image 
                source={category.icon} 
                style={styles.iconImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.categoryTitle}>{category.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconImage: {
    width: 32,
    height: 32,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
});
