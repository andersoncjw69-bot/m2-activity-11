# Activity 11 — Workout Logger

> **🛠️ Stack for this lesson** — Expo SDK 58 / React Native 0.88 + native platform APIs · runs in a development build on a real phone (native modules do not run in Expo Go).
> 📥 Template: [/learn/m2/template/activity-11-workout-logger](/learn/m2/template/activity-11-workout-logger)

A workout screen with type chips, a weight box, big timer text, buttons and a history list. All the layout is ready and wired to five small pieces you write: the timer, the GPS route, the distance, the calories and the Health Connect write.

**Time:** ~45 min core path, ~35 min second sitting · **Concept:** Concept 12 — Workout and Activity Logging

---

## What You'll Build

| # | TODO | File |
|---|------|------|
| 1 | A timer that starts, pauses, resumes and stops without double-counting | `hooks/useWorkoutTimer.js` |
| 2 | GPS points are collected only while the workout is running | `hooks/useGPSRoute.js` |
| 3 | GPS points become a distance in metres | `lib/distance.js` |
| 4 | Time, weight and effort become an estimate of calories | `lib/calories.js` |
| 5 | A finished workout is written to Health Connect as three records | `lib/healthWrites.js` |

There are no commented-out solutions in the code. Each TODO states an outcome, a way to check it and a question to answer in your Notes doc. Read what is already there, work out what each TODO asks for, and write it.

**Already in the starter:** `App.js` (everything on screen); `lib/workoutTypes.js` and `lib/history.js` (a MET table and local history).

## Run It

```bash
npm install --legacy-peer-deps
npx expo start --dev-client
```

Open your **development build** (the app from Activity 19) on a phone that is on the same Wi-Fi as your computer. It finds the running server and loads your code. Native modules do not run in Expo Go.

Health Connect writes are Android only; GPS works on iOS too. On an iPhone the workout is saved to the local history list instead. Add the write permissions to `app.json` and rebuild.

## Verify

Your activity is done when, on a real device:

- [ ] The timer ticks reliably; pausing freezes it and resuming continues from the same second.
- [ ] The GPS route grows while running and stops growing on pause.
- [ ] The final distance is above zero and roughly matches the walk.
- [ ] The calorie estimate is plausible.
- [ ] After Finish, a new `ExerciseSession` shows in the Health Connect app.

## Stretch

Optional. Pick one and write a short note in your Notes doc about what you tried:

- **Your theme.** Pick a sport you actually play, look up its MET value, and make the logger fit it.
- Drop GPS points that moved less than 5 m from the last one.
- Draw the finished route as a line on a map, the way you did in Activity 04 (add the MapLibre package and its plugin first).
- Add a notes field that is written into the exercise session.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in your Notes doc. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — a permission quirk, a platform difference, a debugging story.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific thing you did to confirm — the device test you ran, the screenshot you took, the behavior you watched.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## 📱 Device Evidence (required, 30% of grade)

Full marks need a real device, not a simulator or Expo's web preview. Link these in your Notes doc (`Activity 11 write-up`), under a heading **Device Notes**:

1. **`screenshot-portrait.png`** — one full-screen portrait screenshot from your device showing the timer, distance and calories mid-walk, with the status bar visible (the clock and battery prove it is a real device).
2. **`recording.mp4`** — a 30–60 second screen recording of your real device showing start, pause, resume and finish on a short outdoor walk.
3. **Device Notes** (80–150 words): the phone model and OS, what worked first try, the exact text of anything that broke, and what only the real phone showed you.

Grading: 70% feature works in code, 30% device evidence. "I tested in Expo Go web" is not device evidence.

## Submit

When the Verify checklist is green, submit the link to your Notes doc, then press **Mark as Complete**.

<!-- claude-template-fix: readme-v3 -->

<!-- claude-template-fix: notes-migration-v1 -->
