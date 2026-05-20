import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import PrimaryButton from './PrimaryButton';
import { colors } from './theme';

export default function EmptyState({ icon = 'document-text-outline', title, message, actionLabel, onAction }) {
  return (
    <GlassCard style={styles.card}>
      <Ionicons name={icon} size={42} color={colors.amber} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <PrimaryButton title={actionLabel} icon="arrow-forward" onPress={onAction} style={styles.button} />
      ) : null}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  title: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '900',
    marginTop: 14,
    textAlign: 'center',
  },
  message: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    textAlign: 'center',
  },
  button: {
    marginTop: 18,
    alignSelf: 'stretch',
  },
});
