import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import { colors } from './theme';

export default function ReportCard({ report }) {
  return (
    <GlassCard>
      <View style={styles.top}>
        <View style={styles.iconWrap}>
          <Ionicons name={report.icon || 'warning-outline'} size={22} color={colors.navy950} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.category}>{report.category}</Text>
          <Text style={styles.date}>{new Date(report.createdAt).toLocaleString()}</Text>
        </View>
        <View style={styles.status}>
          <Text style={styles.statusText}>{report.status}</Text>
        </View>
      </View>

      <Text style={styles.description}>{report.description}</Text>

      {report.imageUri ? <Image source={{ uri: report.imageUri }} style={styles.image} /> : null}

      <View style={styles.metaRow}>
        <Ionicons name="location" size={16} color={colors.emeraldSoft} />
        <Text style={styles.metaText}>
          {report.location
            ? `${report.location.latitude.toFixed(5)}, ${report.location.longitude.toFixed(5)}`
            : 'Location not attached'}
        </Text>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  category: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '900',
  },
  date: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
  status: {
    backgroundColor: 'rgba(16,185,129,0.16)',
    borderColor: 'rgba(110,231,183,0.35)',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  statusText: {
    color: colors.emeraldSoft,
    fontSize: 11,
    fontWeight: '900',
  },
  description: {
    color: colors.white,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 14,
  },
  image: {
    height: 150,
    borderRadius: 18,
    marginTop: 14,
    backgroundColor: colors.navy800,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 14,
  },
  metaText: {
    color: colors.muted,
    fontSize: 13,
    flex: 1,
  },
});
