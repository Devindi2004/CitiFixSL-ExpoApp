import AsyncStorage from '@react-native-async-storage/async-storage';

const REPORTS_KEY = 'citifix_sl_reports_v1';
const ONBOARDING_KEY = 'citifix_sl_onboarding_complete_v1';

export async function getReports() {
  try {
    const raw = await AsyncStorage.getItem(REPORTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.warn('Unable to read saved reports', error);
    return [];
  }
}

export async function saveReport(report) {
  const current = await getReports();
  const next = [report, ...current];
  await AsyncStorage.setItem(REPORTS_KEY, JSON.stringify(next));
  return next;
}

export async function clearReports() {
  await AsyncStorage.removeItem(REPORTS_KEY);
}

export async function getOnboardingComplete() {
  const value = await AsyncStorage.getItem(ONBOARDING_KEY);
  return value === 'true';
}

export async function setOnboardingComplete() {
  await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
}
