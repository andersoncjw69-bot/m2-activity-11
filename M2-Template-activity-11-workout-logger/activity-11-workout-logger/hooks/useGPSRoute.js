import { useCallback, useEffect, useState } from 'react';
// Add the import for the location library above this line.

// TODO 2: Collect GPS points only while a workout is running.
//
// Outcome: useGPSRoute(running) returns { points, denied, clear }. points is an array of
//          { latitude, longitude, time } that grows (about every 5 metres) only while `running` is
//          true; it does not grow while paused or idle, and the location subscription is removed the
//          moment `running` turns false or the screen goes away. denied is true when the user refuses
//          location. clear() empties points.
// Verify:  start, walk, pause: the GPS point count on screen stops growing; resume: it grows again.
//          Leave the screen and check that no updates keep arriving.
// Reflect (in your Notes doc): what does a forgotten subscription cost in battery and in wrong distance?
//
// Your code below ↓
export function useGPSRoute(running) {
  const [points] = useState([]);
  const clear = useCallback(() => {}, []);
  return { points, denied: false, clear };
}
