import React, { useEffect, useState } from 'react';
import { Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useWorkoutTimer } from './hooks/useWorkoutTimer';
import { useGPSRoute } from './hooks/useGPSRoute';
import { routeDistance } from './lib/distance';
import { estimateCalories } from './lib/calories';
import { saveWorkout } from './lib/healthWrites';
import { addHistory, loadHistory } from './lib/history';
import { WORKOUT_TYPES } from './lib/workoutTypes';

const pad = (n) => String(n).padStart(2, '0');
const clock = (ms) => {
  const total = Math.floor(ms / 1000);
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
};

export default function App() {
  const timer = useWorkoutTimer();
  const route = useGPSRoute(timer.status === 'running');
  const [type, setType] = useState(WORKOUT_TYPES[0]);
  const [weightText, setWeightText] = useState('60');
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadHistory().then(setHistory);
  }, []);

  const distance = routeDistance(route.points);
  const calories = estimateCalories({ met: type.met, weightKg: parseFloat(weightText), seconds: timer.elapsedMs / 1000 });

  const onFinish = async () => {
    const session = timer.stop();
    if (!session) return;
    const finalDistance = routeDistance(route.points);
    const finalCalories = estimateCalories({ met: type.met, weightKg: parseFloat(weightText), seconds: session.activeMs / 1000 });
    route.clear();

    let source = 'manual';
    if (Platform.OS === 'android') {
      try {
        await saveWorkout({
          startTime: session.startTime,
          endTime: session.endTime,
          distanceMeters: finalDistance,
          calories: finalCalories,
          exerciseType: type.exerciseType,
          title: type.label,
        });
        source = 'health-connect';
        setMessage('Saved to Health Connect.');
      } catch (error) {
        setMessage(`Not saved to Health Connect: ${error.message}`);
      }
    } else {
      setMessage('Saved on this phone (Health Connect is Android only).');
    }
    setHistory(
      await addHistory({
        date: session.endTime.toISOString(),
        type: type.id,
        minutes: Math.round(session.activeMs / 60000),
        distance: Math.round(finalDistance),
        calories: Math.round(finalCalories),
        source,
      })
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Workout Logger</Text>

        <View style={styles.row}>
          {WORKOUT_TYPES.map((t) => (
            <Pressable key={t.id} disabled={timer.status !== 'idle'} onPress={() => setType(t)} style={[styles.chip, type.id === t.id && styles.chipActive]}>
              <Text style={[styles.chipText, type.id === t.id && styles.chipTextActive]}>{t.label}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Weight (kg)</Text>
          <TextInput style={styles.input} value={weightText} onChangeText={setWeightText} keyboardType="decimal-pad" />
        </View>

        <Text style={styles.timer}>{clock(timer.elapsedMs)}</Text>
        <Text style={styles.stats}>{(distance / 1000).toFixed(2)} km   |   {Math.round(calories)} kcal   |   {route.points.length} GPS points</Text>
        {route.denied ? <Text style={styles.error}>Location is off, so distance stays at 0.</Text> : null}

        <View style={styles.row}>
          {timer.status === 'idle' && <Button label="Start" onPress={timer.start} />}
          {timer.status === 'running' && <Button label="Pause" onPress={timer.pause} />}
          {timer.status === 'paused' && <Button label="Resume" onPress={timer.resume} />}
          {timer.status !== 'idle' && <Button label="Finish" onPress={onFinish} danger />}
        </View>
        {message ? <Text style={styles.note}>{message}</Text> : null}

        <Text style={styles.subtitle}>Recent workouts</Text>
        {history.length === 0 ? <Text style={styles.note}>None yet.</Text> : null}
        {history.map((h) => (
          <Text key={h.date} style={styles.historyRow}>
            {new Date(h.date).toLocaleDateString()}  {h.type}  {h.minutes} min  {h.distance} m  {h.calories} kcal  ({h.source})
          </Text>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function Button({ label, onPress, danger }) {
  return (
    <Pressable style={[styles.button, danger && styles.buttonDanger]} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20, paddingTop: 56 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  subtitle: { fontSize: 18, fontWeight: '600', marginTop: 24, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  chip: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 18, borderWidth: 1, borderColor: '#c4c7c5', marginRight: 8 },
  chipActive: { backgroundColor: '#1a73e8', borderColor: '#1a73e8' },
  chipText: { color: '#202124' },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  label: { marginRight: 8, color: '#444' },
  input: { borderWidth: 1, borderColor: '#c4c7c5', borderRadius: 8, paddingHorizontal: 12, height: 40, width: 90 },
  timer: { fontSize: 56, fontWeight: '700', textAlign: 'center', marginVertical: 8 },
  stats: { textAlign: 'center', color: '#444', marginBottom: 16 },
  button: { backgroundColor: '#188038', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 10, marginRight: 8 },
  buttonDanger: { backgroundColor: '#b3261e' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  note: { color: '#444', marginTop: 4 },
  error: { color: '#b3261e', textAlign: 'center', marginBottom: 8 },
  historyRow: { paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#eee', color: '#202124' },
});
