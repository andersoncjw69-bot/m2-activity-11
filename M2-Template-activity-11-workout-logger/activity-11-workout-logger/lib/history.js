import AsyncStorage from '@react-native-async-storage/async-storage';

// Provided: a local list of finished workouts. It is also the manual-log path on iPhone:
// { date, type, minutes, distance, calories, source }.
const KEY = 'm2.workoutHistory';

export async function loadHistory() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function addHistory(entry) {
  const next = [entry, ...(await loadHistory())].slice(0, 20);
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
