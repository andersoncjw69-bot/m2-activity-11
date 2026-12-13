// Add the imports from react-native-health-connect that you use above this line.

// Provided: the three record types a finished workout writes.
export const WRITE_PERMISSIONS = [
  { accessType: 'write', recordType: 'ExerciseSession' },
  { accessType: 'write', recordType: 'Distance' },
  { accessType: 'write', recordType: 'TotalCaloriesBurned' },
];

// TODO 5: Write the finished workout into Health Connect.
//
// Outcome: saveWorkout({ startTime, endTime, distanceMeters, calories, exerciseType, title }) asks for
//          write access to the three types in WRITE_PERMISSIONS and, if all were granted, writes one
//          exercise session, one distance (metres) and one calorie (kilocalories) record covering the
//          same start and end. If access is refused it throws an Error with a plain-English message.
//          startTime and endTime are Dates; exerciseType is a name such as 'WALKING', 'RUNNING' or 'BIKING'.
// Verify:  finish a short walk: the Health Connect app shows a new exercise session with your
//          distance and calories. Refuse access once: the app shows your message and nothing crashes.
// Reflect (in your Notes doc): why write three records instead of putting everything on the session?
//
// Your code below ↓
export async function saveWorkout({ startTime, endTime, distanceMeters, calories, exerciseType = 'WALKING', title = 'Workout' }) {
  throw new Error('saveWorkout is not written yet (TODO 5).');
}
