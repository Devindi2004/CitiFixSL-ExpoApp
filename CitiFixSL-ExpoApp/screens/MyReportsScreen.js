import React, { useCallback, useState } from 'react';
import { Alert, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import ScreenShell from '../components/ScreenShell';
import GlassCard from '../components/GlassCard';
import EmptyState from '../components/EmptyState';
import PrimaryButton from '../components/PrimaryButton';
import ReportCard from '../components/ReportCard';
import { colors } from '../components/theme';
import { clearReports, getReports } from '../utils/storage';

export default function MyReportsScreen({ navigation }) {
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

  const refresh = async () => {
    setRefreshing(true);
    await loadReports();
    setRefreshing(false);
  };

  const confirmClear = () => {
    if (reports.length === 0) {
      Alert.alert('No reports', 'There are no saved reports to clear.');
      return;
    }

    Alert.alert('Clear saved reports?', 'This removes only the local demo records on this device.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: async () => {
          await clearReports();
          setReports([]);
          Alert.alert('Cleared', 'Local reports have been removed.');
        },
      },
    ]);
  };

  return (
    <ScreenShell
      title="My Reports"
      subtitle="Track every issue saved on this device. මගේ වාර්තා."
      scroll={false}
      right={
        <View style={styles.badge}>
          <Ionicons name="albums" size={22} color={colors.amber} />
          <Text style={styles.badgeText}>{reports.length}</Text>
        </View>
      }
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.amber} />}
      >
        {reports.length === 0 ? (
          <EmptyState
            icon="clipboard-outline"
            title="No local reports yet"
            message="Submit your first civic issue with a category, GPS location and details."
            actionLabel="Create Report"
            onAction={() => navigation.navigate('Report')}
          />
        ) : (
          <>
            <GlassCard style={styles.summary}>
              <Text style={styles.summaryNumber}>{reports.length}</Text>
              <Text style={styles.summaryText}>reports ready for civic follow-up</Text>
            </GlassCard>
            {reports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
            <PrimaryButton
              title="Clear Local Reports"
              icon="trash-outline"
              variant="ghost"
              onPress={confirmClear}
              style={{ marginTop: 4 }}
            />
          </>
        )}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  badge: {
    minWidth: 68,
    height: 54,
    borderRadius: 20,
    backgroundColor: 'rgba(251,191,36,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(251,191,36,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  badgeText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '900',
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  summaryNumber: {
    color: colors.amber,
    fontSize: 34,
    fontWeight: '900',
  },
  summaryText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
    flex: 1,
  },
});
