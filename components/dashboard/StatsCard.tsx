import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface StatsCardProps {
  title: string;
  count: number;
  backgroundColor: string;
  textColor?: string;
}

export default function StatsCard({ 
  title, 
  count, 
  backgroundColor, 
  textColor = '#000' 
}: StatsCardProps) {
  return (
    <View style={[styles.card, { backgroundColor }]}>
      <Text style={[styles.count, { color: textColor }]}>{count}</Text>
      <Text style={[styles.title, { color: textColor }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    marginHorizontal: 6,
    marginVertical: 8,
    minHeight: 100,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  count: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'left',
  },
});
