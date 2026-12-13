const EARTH_RADIUS_METERS = 6371008.8;

function isValidCoordinate(point) {
  return (
    point !== null &&
    typeof point === 'object' &&
    Number.isFinite(point.latitude) &&
    Number.isFinite(point.longitude) &&
    point.latitude >= -90 &&
    point.latitude <= 90 &&
    point.longitude >= -180 &&
    point.longitude <= 180
  );
}

export function haversine(a, b) {
  if (!isValidCoordinate(a) || !isValidCoordinate(b)) {
    return 0;
  }

  const toRadians = (degrees) => (degrees * Math.PI) / 180;
  const latitudeDelta = toRadians(b.latitude - a.latitude);
  const longitudeDelta = toRadians(b.longitude - a.longitude);
  const latitudeA = toRadians(a.latitude);
  const latitudeB = toRadians(b.latitude);

  const haversineValue =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(latitudeA) * Math.cos(latitudeB) * Math.sin(longitudeDelta / 2) ** 2;
  const angularDistance = 2 * Math.atan2(
    Math.sqrt(haversineValue),
    Math.sqrt(1 - haversineValue)
  );

  return EARTH_RADIUS_METERS * angularDistance;
}

export function routeDistance(points) {
  if (!Array.isArray(points) || points.length < 2) {
    return 0;
  }

  let totalMeters = 0;
  for (let index = 1; index < points.length; index += 1) {
    if (!isValidCoordinate(points[index - 1]) || !isValidCoordinate(points[index])) {
      continue;
    }
    totalMeters += haversine(points[index - 1], points[index]);
  }
  return totalMeters;
}
