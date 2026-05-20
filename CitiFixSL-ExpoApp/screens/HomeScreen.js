import React, { useCallback, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import ScreenShell from '../components/ScreenShell';
import GlassCard from '../components/GlassCard';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../components/theme';
import { getReports } from '../utils/storage';

const quickCategories = [
  { label: 'Pothole', si: 'වළ', icon: 'trail-sign', color: colors.amber },
  { label: 'Garbage', si: 'කසළ', icon: 'trash', color: colors.emerald },
  { label: 'Flooding', si: 'ගංවතුර', icon: 'water', color: '#38bdf8' },
  { label: 'Street light', si: 'විදුලි පහන්', icon: 'bulb', color: '#fef08a' },
];

export default function HomeScreen({ navigation }) {
  const [reports, setReports] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadReports = useCallback(async () => {
    const saved = await getReports();
    setReports(saved);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadReports();
    }, [loadReports])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadReports();
    setRefreshing(false);
  };

  return (
    <ScreenShell
      title="Civic Dashboard"
      subtitle="Report public issues and track your city care impact. නගරය ගැන බලමු."
      scroll={false}
      right={
        <View style={styles.scoreBubble}>
          <Text style={styles.scoreValue}>{reports.length * 25}</Text>
          <Text style={styles.scoreLabel}>Score</Text>
        </View>
      }
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.amber} />}
      >
        <GlassCard style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons name="map" size={28} color={colors.navy950} />
          </View>
          <Text style={styles.heroTitle}>Make your neighbourhood visible</Text>
          <Text style={styles.heroText}>
            Add a report with category, details, image and GPS so it is easy to follow up.
          </Text>
          <View style={styles.heroActions}>
            <PrimaryButton
              title="New Report"
              icon="add"
              onPress={() => navigation.navigate('Report')}
              style={{ flex: 1 }}
            />
            <PrimaryButton
              title="My Reports"
              icon="albums-outline"
              variant="ghost"
              onPress={() => navigation.navigate('Reports')}
              style={{ flex: 1 }}
            />
          </View>
        </GlassCard>

        <View style={styles.statsRow}>
          <GlassCard style={styles.statCard}>
            <Text style={styles.statNumber}>{reports.length}</Text>
            <Text style={styles.statText}>Saved reports</Text>
          </GlassCard>
          <GlassCard style={styles.statCard}>
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statText}>Issue types</Text>
          </GlassCard>
        </View>

        <Text style={styles.sectionTitle}>Quick categories / ඉක්මන් වර්ග</Text>
        <View style={styles.categoryGrid}>
          {quickCategories.map((item) => (
            <Pressable
              key={item.label}
              onPress={() => navigation.navigate('Report', { category: item.label })}
              style={({ pressed }) => [styles.category, pressed ? styles.pressed : null]}
            >
              <Ionicons name={item.icon} size={24} color={item.color} />
              <Text style={styles.categoryText}>{item.label}</Text>
              <Text style={styles.categorySi}>{item.si}</Text>
            </Pressable>
          ))}
        </View>

        <PrimaryButton
          title="View Community Alerts"
          icon="megaphone-outline"
          variant="ghost"
          onPress={() => navigation.navigate('Alerts')}
          style={{ marginTop: 16 }}
        />
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scoreBubble: {
    width: 74,
    height: 74,
    borderRadius: 22,
    backgroundColor: 'rgba(16,185,129,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(110,231,183,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreValue: {
    color: colors.emeraldSoft,
    fontSize: 20,
    fontWeight: '900',
  },
  scoreLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '700',
  },
  hero: {
    padding: 20,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 20,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '900',
  },
  heroText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  heroActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
  },
  statNumber: {
    color: colors.amber,
    fontSize: 28,
    fontWeight: '900',
  },
  statText: {
    color: colors.muted,
    marginTop: 4,
    fontWeight: '700',
  },
  sectionTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 10,
    marginBottom: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  category: {
    width: '47.8%',
    minHeight: 112,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: 'rgba(255,255,255,0.075)',
    padding: 16,
    justifyContent: 'space-between',
  },
  categoryText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '900',
    marginTop: 12,
  },
  categorySi: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
  pressed: {
    opacity: 0.78,
  },
});
