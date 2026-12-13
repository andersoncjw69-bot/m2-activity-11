export function estimateCalories({ met, weightKg, seconds }) {
  if (
    typeof met !== 'number' ||
    typeof weightKg !== 'number' ||
    typeof seconds !== 'number' ||
    !Number.isFinite(met) ||
    !Number.isFinite(weightKg) ||
    !Number.isFinite(seconds) ||
    met <= 0 ||
    weightKg <= 0 ||
    seconds <= 0
  ) {
    return 0;
  }

  // MET estimates are population averages, not exact measurements of an individual's calorie burn.
  return met * weightKg * (seconds / 3600);
}
