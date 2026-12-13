import { useCallback, useEffect, useRef, useState } from 'react';

// TODO 1: Build a workout timer that can pause and never double-counts.
//
// Outcome: useWorkoutTimer() returns { status, elapsedMs, start, pause, resume, stop }.
//          status is 'idle', 'running' or 'paused'. While running, elapsedMs updates about four times
//          a second; while paused it holds still; resuming carries on from the same second. Calling
//          start while running, or resume while not paused, changes nothing. stop() returns
//          { startTime, endTime, activeMs } (two Dates and the milliseconds spent running, pauses
//          excluded), resets the timer to idle at zero, and returns null if there was no workout.
// Verify:  start, wait 5 s, pause for a minute, resume, wait 3 s, finish: activeMs is about 8000.
//          Tap Start twice quickly: the time does not jump.
// Reflect (in your Notes doc): why does counting ticks drift, and what do you measure instead?
//
// Your code below ↓
export function useWorkoutTimer() {
  return {
    status: 'idle',
    elapsedMs: 0,
    start() {},
    pause() {},
    resume() {},
    stop() {
      return null;
    },
  };
}
