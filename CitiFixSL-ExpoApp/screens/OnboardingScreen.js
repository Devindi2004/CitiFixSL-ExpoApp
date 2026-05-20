import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassCard from '../components/GlassCard';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../components/theme';

const features = [
  { icon: 'camera', text: 'Photo proof / පින්තූර සාක්ෂි' },
  { icon: 'location', text: 'GPS location / ස්ථානය' },
  { icon: 'flash', text: 'Fast civic action / ඉක්මන් විසඳුම්' },
];

export default function OnboardingScreen({ onStart }) {
  return (
    <LinearGradient colors={['#07111f', '#10233b', '#07111f']} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.brandBadge}>
          <Ionicons name="shield-checkmark" size={26} color={colors.navy950} />
        </View>
        <Text style={styles.title}>CitiFix SL</Text>
        <Text style={styles.subtitle}>
          Report civic issues across Sri Lanka with photos, GPS and clear local records.
        </Text>

        <GlassCard style={styles.card}>
          <Text style={styles.cardTitle}>Smart city reporting for everyone</Text>
          {features.map((feature) => (
            <View key={feature.text} style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Ionicons name={feature.icon} size={18} color={colors.amber} />
              </View>
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          ))}
        </GlassCard>

        <PrimaryButton title="Get Started / ආරම්භ කරන්න" icon="arrow-forward" onPress={onStart} />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safe: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  brandBadge: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  title: {
    color: colors.white,
    fontSize: 46,
    fontWeight: '900',
    letterSpacing: 0,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 10,
    marginBottom: 24,
  },
  card: {
    marginBottom: 20,
  },
  cardTitle: {
    color: colors.white,
    fontSize: 19,
    fontWeight: '900',
    marginBottom: 16,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 14,
    backgroundColor: 'rgba(251,191,36,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
  },
});
