import { commonStyles } from '@/styles/common';
import { theme } from '@/styles/theme';
import { useAuth, useClerk } from '@clerk/clerk-expo';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const styles = StyleSheet.create({
  imageSection: {
    flex: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    maxHeight: 450,
    maxWidth: 380,
  },
  contentSection: {
    flex: 0.8,
    paddingHorizontal: theme.spacing.xl,
    justifyContent: 'center',
    marginBottom: theme.spacing.lg,
  },
  textContent: {
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: theme.fontSize['3xl'],
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
    lineHeight: 40,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: theme.fontSize.base,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 24,
    fontWeight: theme.fontWeight.normal,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.md,
  },
  bottomSection: {
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing['2xl'],
    paddingTop: theme.spacing.lg,
  },
  getStartedButton: {
    backgroundColor: theme.colors.green[600],
    borderRadius: theme.borderRadius.xl,
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    marginBottom: theme.spacing.md,
  },
  getStartedText: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
    marginRight: theme.spacing.sm,
  },
  getStartedArrow: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.white,
  },
  signOutButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.8)',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
  },
  signOutText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
  },

});
export default function OnboardingScreen() {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const { signOut } = useClerk();

  const handleGetStarted = () => {
    if (isSignedIn) {
      // User is already signed in, go to dashboard
      router.push('/dashboard');
    } else {
      // User needs to sign in, go to login screen
      router.push('/login');
    }
  };

  return (
    <SafeAreaView style={commonStyles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#0EA5E9', '#38BDF8', '#BAE6FD']}
        style={commonStyles.container}
      >
        {/* Hero Image Section */}
        <View style={styles.imageSection}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.heroImage}
            resizeMode="contain"
          />
        </View>

        {/* Content Section */}
        <View style={styles.contentSection}>
          <View style={styles.textContent}>
            <Text style={styles.welcomeTitle}>
            Report, Track, Resolve 
            </Text>
            <Text style={styles.welcomeSubtitle}>
            Together for a Smarter Jharkhand
            </Text>
          </View>
        </View>

        {/* Bottom Button Section */}
        <View style={styles.bottomSection}>
          <TouchableOpacity 
            style={styles.getStartedButton}
            onPress={handleGetStarted}
          >
            <Text style={styles.getStartedText}>
              {isSignedIn ? 'Continue to Dashboard' : "Let's Get Started"}
            </Text>
            <Text style={styles.getStartedArrow}>→</Text>
          </TouchableOpacity>

          {/* Sign Out Option */}
          {isSignedIn && (
            <TouchableOpacity 
              style={styles.signOutButton}
              onPress={() => signOut()}
            >
              <Text style={styles.signOutText}>
                Sign Out to Test Login
              </Text>
            </TouchableOpacity>
          )}
        </View>


      </LinearGradient>
    </SafeAreaView>
  );
}
