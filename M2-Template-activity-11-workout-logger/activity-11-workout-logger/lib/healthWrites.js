// Provided: the three record types a finished workout writes.
export const WRITE_PERMISSIONS = [
  { accessType: 'write', recordType: 'ExerciseSession' },
  { accessType: 'write', recordType: 'Distance' },
  { accessType: 'write', recordType: 'TotalCaloriesBurned' },
];

export async function saveWorkout({ startTime, endTime, distanceMeters, calories, exerciseType = 'WALKING', title = 'Workout' }) {
  const {
    ExerciseType,
    SdkAvailabilityStatus,
    getSdkStatus,
    initialize,
    insertRecords,
    requestPermission,
  } = require('react-native-health-connect');

  if (!(startTime instanceof Date) || !(endTime instanceof Date) || Number.isNaN(startTime.getTime()) || Number.isNaN(endTime.getTime())) {
    throw new Error('A valid workout start and end time are required.');
  }
  if (endTime <= startTime) {
    throw new Error('The workout end time must be after its start time.');
  }
  if (!Number.isFinite(distanceMeters) || distanceMeters < 0 || !Number.isFinite(calories) || calories < 0) {
    throw new Error('Distance and calories must be valid non-negative numbers.');
  }

  const sdkStatus = await getSdkStatus();
  if (sdkStatus === SdkAvailabilityStatus.SDK_UNAVAILABLE) {
    throw new Error('Health Connect is not available on this device.');
  }
  if (sdkStatus === SdkAvailabilityStatus.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED) {
    throw new Error('Please update Health Connect, then try again.');
  }
  if (sdkStatus !== SdkAvailabilityStatus.SDK_AVAILABLE) {
    throw new Error('Health Connect is unavailable.');
  }

  const initialized = await initialize();
  if (!initialized) {
    throw new Error('Health Connect could not be initialized.');
  }

  const grantedPermissions = await requestPermission(WRITE_PERMISSIONS);
  const granted = new Set(
    grantedPermissions.map(({ accessType, recordType }) => `${accessType}:${recordType}`)
  );
  const missingPermissions = WRITE_PERMISSIONS.filter(
    ({ accessType, recordType }) => !granted.has(`${accessType}:${recordType}`)
  );
  if (missingPermissions.length > 0) {
    throw new Error('Health Connect write permission was not granted.');
  }

  const start = startTime.toISOString();
  const end = endTime.toISOString();
  const exerciseTypeValue = ExerciseType[exerciseType] ?? ExerciseType.OTHER_WORKOUT;

  try {
    await insertRecords([
      {
        recordType: 'ExerciseSession',
        startTime: start,
        endTime: end,
        exerciseType: exerciseTypeValue,
        title,
      },
    ]);
    await insertRecords([
      {
        recordType: 'Distance',
        startTime: start,
        endTime: end,
        distance: { value: distanceMeters, unit: 'meters' },
      },
    ]);
    await insertRecords([
      {
        recordType: 'TotalCaloriesBurned',
        startTime: start,
        endTime: end,
        energy: { value: calories, unit: 'kilocalories' },
      },
    ]);
  } catch (error) {
    throw new Error(`The workout could not be saved to Health Connect: ${error.message}`);
  }
}
