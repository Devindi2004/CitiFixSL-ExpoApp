import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from './theme';

export default function PrimaryButton({
  title,
  onPress,
  icon,
  loading = false,
  disabled = false,
  variant = 'primary',
  style,
}) {
  const isGhost = variant === 'ghost';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [style, pressed && !disabled ? styles.pressed : null, disabled ? styles.disabled : null]}
    >
      <LinearGradient
        colors={isGhost ? ['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.05)'] : ['#fbbf24', '#10b981']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.button, isGhost && styles.ghost]}
      >
        {loading ? (
          <ActivityIndicator color={isGhost ? colors.amber : colors.navy950} />
        ) : (
          <View style={styles.content}>
            {icon ? <Ionicons name={icon} size={20} color={isGhost ? colors.amber : colors.navy950} /> : null}
            <Text style={[styles.text, isGhost && styles.ghostText]}>{title}</Text>
          </View>
        )}
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  ghost: {
    borderWidth: 1,
    borderColor: colors.line,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  text: {
    color: colors.navy950,
    fontWeight: '900',
    fontSize: 15,
  },
  ghostText: {
    color: colors.white,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.55,
  },
});
