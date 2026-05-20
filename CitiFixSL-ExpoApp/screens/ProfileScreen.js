import React, { useCallback, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import ScreenShell from '../components/ScreenShell';
import GlassCard, { Divider } from '../components/GlassCard';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../components/theme';
import { getReports } from '../utils/storage';

export default function ProfileScreen({ navigation }) {
  const [reports, setReports] = useState([]);

  useFocusEffect(
    useCallback(() => {
      getReports().then(setReports);
    }, [])
  );

  const score = reports.length * 25;
  const level = score >= 150 ? 'Civic Champion' : score >= 75 ? 'Active Citizen' : 'New Reporter';

  return (
    <ScreenShell title="Citizen Profile" subtitle="Your local civic contribution dashboard. පුරවැසි ලකුණු.">
      <GlassCard style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={36} color={colors.navy950} />
        </View>
        <Text style={styles.name}>Sri Lankan Citizen</Text>
        <Text style={styles.handle}>CitiFix SL verified local profile</Text>

        <Divider />

        <View style={styles.scoreRow}>
          <View style={styles.scoreBox}>
            <Text style={styles.score}>{score}</Text>
            <Text style={styles.scoreLabel}>Citizen score</Text>
          </View>
          <View style={styles.scoreBox}>
            <Text style={styles.score}>{reports.length}</Text>
            <Text style={styles.scoreLabel}>Total reports</Text>
          </View>
        </View>

        <View style={styles.levelPill}>
          <Ionicons name="ribbon" size={18} color={colors.amber} />
          <Text style={styles.levelText}>{level}</Text>
        </View>
      </GlassCard>

      <GlassCard>
        <Text style={styles.sectionTitle}>Profile actions</Text>
        <View style={styles.actionList}>
          <PrimaryButton
            title="Create New Report"
            icon="add-circle-outline"
            onPress={() => navigation.navigate('Report')}
          />
          <PrimaryButton
            title="View My Reports"
            icon="albums-outline"
            variant="ghost"
            onPress={() => navigation.navigate('Reports')}
          />
          <PrimaryButton
            title="Refresh Profile"
            icon="refresh"
            variant="ghost"
            onPress={async () => {
              const saved = await getReports();
              setReports(saved);
              Alert.alert('Profile refreshed', 'Your latest local report count is displayed.');
            }}
          />
        </View>
      </GlassCard>

      <GlassCard>
        <Text style={styles.sectionTitle}>Impact guide / බලපෑම</Text>
        <Text style={styles.guide}>Each valid local report adds 25 points to your citizen score.</Text>
        <Text style={styles.guide}>Attach GPS and a clear description to make reports easier to act on.</Text>
      </GlassCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    alignItems: 'center',
  },
  avatar: {
    width: 86,
    height: 86,
    borderRadius: 30,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  name: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '900',
  },
  handle: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 5,
  },
  scoreRow: {
    flexDirection: 'row',
    gap: 12,
    alignSelf: 'stretch',
  },
  scoreBox: {
    flex: 1,
    borderRadius: 18,
    padding: 16,
    backgroundColor: 'rgba(7,17,31,0.58)',
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
  },
  score: {
    color: colors.emeraldSoft,
    fontSize: 28,
    fontWeight: '900',
  },
  scoreLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 4,
    textAlign: 'center',
  },
  levelPill: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(251,191,36,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(251,191,36,0.28)',
  },
  levelText: {
    color: colors.white,
    fontWeight: '900',
  },
  sectionTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 12,
  },
  actionList: {
    gap: 10,
  },
  guide: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 8,
  },
});
