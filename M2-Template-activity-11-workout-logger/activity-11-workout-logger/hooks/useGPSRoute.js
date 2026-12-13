import { useCallback, useEffect, useState } from 'react';
import * as Location from 'expo-location';

export function useGPSRoute(running) {
  const [points, setPoints] = useState([]);
  const [denied, setDenied] = useState(false);

  const clear = useCallback(() => {
    setPoints([]);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let subscription = null;

    const startTracking = async () => {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (cancelled) {
        return;
      }

      if (!permission.granted) {
        setDenied(true);
        return;
      }

      setDenied(false);
      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.BestForNavigation,
          distanceInterval: 5,
          timeInterval: 1000,
        },
        (location) => {
          if (cancelled) {
            return;
          }

          setPoints((currentPoints) => [
            ...currentPoints,
            {
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
              time: location.timestamp,
            },
          ]);
        }
      );

      if (cancelled) {
        subscription.remove();
        subscription = null;
      }
    };

    if (running) {
      startTracking().catch(() => {
        if (!cancelled) {
          setDenied(true);
        }
      });
    }

    return () => {
      cancelled = true;
      subscription?.remove();
    };
  }, [running]);

  return { points, denied, clear };
}
