import React, { useEffect, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import ScreenShell from '../components/ScreenShell';
import GlassCard from '../components/GlassCard';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../components/theme';
import { saveReport } from '../utils/storage';

const categories = [
  { label: 'Pothole', si: 'මාර්ග වළ', icon: 'trail-sign' },
  { label: 'Garbage', si: 'කසළ ගැටලුව', icon: 'trash' },
  { label: 'Street light', si: 'වීදි විදුලි පහන්', icon: 'bulb' },
  { label: 'Water leak', si: 'ජල කාන්දුව', icon: 'water' },
  { label: 'Flooding', si: 'ගංවතුර', icon: 'rainy' },
  { label: 'Unsafe area', si: 'අනාරක්ෂිත ස්ථානය', icon: 'warning' },
];

export default function ReportIssueScreen({ route, navigation }) {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState('');
  const [location, setLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (route.params?.category) {
      setCategory(route.params.category);
    }
  }, [route.params?.category]);

  const selectedCategory = categories.find((item) => item.label === category);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission needed', 'Please allow photo access to attach issue evidence.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.75,
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      setImageUri(result.assets[0].uri);
    }
  };

  const getCurrentLocation = async () => {
    setLocating(true);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Permission needed', 'Please allow location access to tag the issue correctly.');
        return;
      }

      const current = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setLocation({
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
      });
      Alert.alert('Location attached', 'GPS coordinates have been added to this report.');
    } catch (error) {
      Alert.alert('Location failed', 'Could not get your current GPS location. Try again.');
    } finally {
      setLocating(false);
    }
  };

  const resetForm = () => {
    setCategory('');
    setDescription('');
    setImageUri('');
    setLocation(null);
    navigation.setParams({ category: undefined });
  };

  const submitReport = async () => {
    if (!category) {
      Alert.alert('Select category', 'Choose an issue category before submitting.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Add description', 'Please describe the issue in a few words.');
      return;
    }
    if (!location) {
      Alert.alert('Add GPS location', 'Tap Current Location so the issue can be mapped.');
      return;
    }

    setSubmitting(true);
    try {
      await saveReport({
        id: `${Date.now()}`,
        category,
        categorySi: selectedCategory?.si || '',
        icon: selectedCategory?.icon || 'warning',
        description: description.trim(),
        imageUri,
        location,
        status: 'Submitted',
        createdAt: new Date().toISOString(),
      });
      Alert.alert('Report submitted', 'Your CitiFix SL report was saved locally.', [
        {
          text: 'View My Reports',
          onPress: () => {
            resetForm();
            navigation.navigate('Reports');
          },
        },
        {
          text: 'Add Another',
          onPress: resetForm,
        },
      ]);
    } catch (error) {
      Alert.alert('Save failed', 'The report could not be saved. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScreenShell title="Report Issue" subtitle="Tell us what needs attention. වාර්තා කරන්න.">
      <Text style={styles.sectionTitle}>Category / වර්ගය</Text>
      <View style={styles.grid}>
        {categories.map((item) => {
          const selected = item.label === category;
          return (
            <Pressable
              key={item.label}
              onPress={() => setCategory(item.label)}
              style={({ pressed }) => [styles.category, selected && styles.categorySelected, pressed && styles.pressed]}
            >
              <Ionicons name={item.icon} size={22} color={selected ? colors.navy950 : colors.amber} />
              <Text style={[styles.categoryText, selected && styles.categorySelectedText]}>{item.label}</Text>
              <Text style={[styles.categorySi, selected && styles.categorySelectedText]}>{item.si}</Text>
            </Pressable>
          );
        })}
      </View>

      <GlassCard>
        <Text style={styles.label}>Description / විස්තරය</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Example: Large pothole near bus halt, dangerous after rain"
          placeholderTextColor="#64748b"
          multiline
          textAlignVertical="top"
          style={styles.input}
        />

        <View style={styles.buttonRow}>
          <PrimaryButton
            title={imageUri ? 'Change Photo' : 'Upload Photo'}
            icon="image-outline"
            variant="ghost"
            onPress={pickImage}
            style={{ flex: 1 }}
          />
          <PrimaryButton
            title={location ? 'GPS Added' : 'Current GPS'}
            icon="navigate-outline"
            variant="ghost"
            loading={locating}
            onPress={getCurrentLocation}
            style={{ flex: 1 }}
          />
        </View>

        {imageUri ? (
          <View style={styles.previewWrap}>
            <Image source={{ uri: imageUri }} style={styles.preview} />
            <Pressable onPress={() => setImageUri('')} style={styles.removeImage}>
              <Ionicons name="close" size={18} color={colors.white} />
            </Pressable>
          </View>
        ) : null}

        {location ? (
          <View style={styles.locationPill}>
            <Ionicons name="location" size={16} color={colors.emeraldSoft} />
            <Text style={styles.locationText}>
              {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
            </Text>
          </View>
        ) : null}
      </GlassCard>

      <PrimaryButton title="Submit Report" icon="checkmark-circle" loading={submitting} onPress={submitReport} />
      <PrimaryButton title="Clear Form" icon="refresh" variant="ghost" onPress={resetForm} style={{ marginTop: 12 }} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 14,
  },
  category: {
    width: '48.2%',
    minHeight: 104,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 20,
    padding: 14,
    justifyContent: 'space-between',
  },
  categorySelected: {
    backgroundColor: colors.amber,
    borderColor: colors.amber,
  },
  categoryText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 10,
  },
  categorySi: {
    color: colors.muted,
    fontSize: 11,
    marginTop: 2,
  },
  categorySelectedText: {
    color: colors.navy950,
  },
  pressed: {
    opacity: 0.78,
  },
  label: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 10,
  },
  input: {
    minHeight: 132,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: 'rgba(7,17,31,0.65)',
    color: colors.white,
    padding: 14,
    fontSize: 14,
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  previewWrap: {
    marginTop: 14,
  },
  preview: {
    height: 180,
    borderRadius: 18,
    backgroundColor: colors.navy800,
  },
  removeImage: {
    position: 'absolute',
    right: 10,
    top: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(7,17,31,0.78)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: 'rgba(16,185,129,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(110,231,183,0.35)',
  },
  locationText: {
    color: colors.emeraldSoft,
    fontSize: 13,
    fontWeight: '800',
  },
});
