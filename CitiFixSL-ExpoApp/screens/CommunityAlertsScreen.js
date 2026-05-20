import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenShell from '../components/ScreenShell';
import GlassCard from '../components/GlassCard';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../components/theme';

const initialAlerts = [
  {
    id: '1',
    title: 'Flood watch near Kelani River',
    area: 'Colombo / කොළඹ',
    level: 'High',
    time: 'Today 7:30 AM',
    message: 'Low-lying roads may collect water during evening rain. Avoid unnecessary travel.',
    icon: 'rainy',
  },
  {
    id: '2',
    title: 'Garbage collection delay',
    area: 'Kandy / මහනුවර',
    level: 'Medium',
    time: 'Today 9:10 AM',
    message: 'Collection team delayed in two wards. Keep bins secured until pickup.',
    icon: 'trash',
  },
  {
    id: '3',
    title: 'Street light maintenance',
    area: 'Galle / ගාල්ල',
    level: 'Info',
    time: 'Yesterday 6:45 PM',
    message: 'Repairs scheduled for the Fort access road lights tonight.',
    icon: 'bulb',
  },
];

export default function CommunityAlertsScreen({ navigation }) {
  const [acknowledged, setAcknowledged] = useState({});

  const acknowledge = (id) => {
    setAcknowledged((current) => ({ ...current, [id]: true }));
    Alert.alert('Alert acknowledged', 'This alert is marked as seen on your device.');
  };

  return (
    <ScreenShell title="Community Alerts" subtitle="Local notices and safety updates. ජනතාවට දැනුම්දීම්.">
      {initialAlerts.map((item) => (
        <GlassCard key={item.id}>
          <View style={styles.alertTop}>
            <View style={[styles.alertIcon, item.level === 'High' && styles.highIcon]}>
              <Ionicons name={item.icon} size={22} color={item.level === 'High' ? colors.white : colors.amber} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.area}>{item.area} • {item.time}</Text>
            </View>
            <View style={[styles.level, item.level === 'High' && styles.high, item.level === 'Medium' && styles.medium]}>
              <Text style={styles.levelText}>{item.level}</Text>
            </View>
          </View>
          <Text style={styles.message}>{item.message}</Text>
          <Pressable
            onPress={() => acknowledge(item.id)}
            style={({ pressed }) => [styles.ackButton, acknowledged[item.id] && styles.ackDone, pressed && styles.pressed]}
          >
            <Ionicons
              name={acknowledged[item.id] ? 'checkmark-circle' : 'eye-outline'}
              size={18}
              color={acknowledged[item.id] ? colors.emeraldSoft : colors.white}
            />
            <Text style={[styles.ackText, acknowledged[item.id] && styles.ackTextDone]}>
              {acknowledged[item.id] ? 'Seen / දැක්කා' : 'Mark Seen'}
            </Text>
          </Pressable>
        </GlassCard>
      ))}
      <PrimaryButton
        title="Report Related Issue"
        icon="add-circle-outline"
        onPress={() => navigation.navigate('Report')}
      />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  alertTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  alertIcon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: 'rgba(251,191,36,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  highIcon: {
    backgroundColor: colors.red,
  },
  title: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '900',
  },
  area: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 3,
  },
  level: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: 'rgba(148,163,184,0.14)',
  },
  high: {
    backgroundColor: 'rgba(251,113,133,0.24)',
  },
  medium: {
    backgroundColor: 'rgba(251,191,36,0.18)',
  },
  levelText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '900',
  },
  message: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 14,
  },
  ackButton: {
    marginTop: 14,
    minHeight: 42,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: 'rgba(255,255,255,0.06)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ackDone: {
    backgroundColor: 'rgba(16,185,129,0.14)',
    borderColor: 'rgba(110,231,183,0.35)',
  },
  ackText: {
    color: colors.white,
    fontWeight: '900',
  },
  ackTextDone: {
    color: colors.emeraldSoft,
  },
  pressed: {
    opacity: 0.78,
  },
});
