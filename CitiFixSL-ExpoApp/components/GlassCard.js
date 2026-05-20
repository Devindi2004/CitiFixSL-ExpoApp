import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, shadow } from './theme';

export default function GlassCard({ children, style }) {
  return (
    <LinearGradient
      colors={['rgba(255,255,255,0.12)', 'rgba(255,255,255,0.055)']}
      style={[styles.card, style]}
    >
      {children}
    </LinearGradient>
  );
}

export function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 18,
    marginBottom: 14,
    ...shadow,
  },
  divider: {
    height: 1,
    backgroundColor: colors.line,
    marginVertical: 14,
  },
});
