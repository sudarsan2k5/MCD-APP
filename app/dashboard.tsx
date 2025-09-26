import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryGrid from '@/components/dashboard/CategoryGrid';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import StatsCard from '@/components/dashboard/StatsCard';

export default function Dashboard() {
  const router = useRouter();
  
  const handleMenuPress = () => {
    // TODO: Implement menu functionality
    console.log('Menu pressed');
  };

  const handleNotificationPress = () => {
    // TODO: Implement notification functionality
    console.log('Notification pressed');
  };

  const handleCategoryPress = (categoryId: string) => {
    // Navigate to create complaint screen with selected category
    router.push({
      pathname: '/create-complaint',
      params: { category: categoryId }
    });
  };

  // Mock data - replace with actual API data
  const complaintsData = {
    total: 0,
    closed: 0,
    open: 0,
    pending: 0,
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <DashboardHeader 
        onMenuPress={handleMenuPress}
        onNotificationPress={handleNotificationPress}
      />
      
      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Statistics Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <StatsCard
              title="Total Complaints"
              count={complaintsData.total}
              backgroundColor="#C084FC"
              textColor="#000"
            />
            <StatsCard
              title="Closed Complaints"
              count={complaintsData.closed}
              backgroundColor="#EF4444"
              textColor="#FFF"
            />
          </View>
          
          <View style={styles.statsRow}>
            <StatsCard
              title="Open Complaints"
              count={complaintsData.open}
              backgroundColor="#7DD3FC"
              textColor="#000"
            />
            <StatsCard
              title="Pending Complaints"
              count={complaintsData.pending}
              backgroundColor="#FBBF24"
              textColor="#000"
            />
          </View>
        </View>

        {/* Category Grid */}
        <CategoryGrid onCategoryPress={handleCategoryPress} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    flex: 1,
  },
  statsContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: -6,
  },
});

