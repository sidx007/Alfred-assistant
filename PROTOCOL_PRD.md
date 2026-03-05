# PRODUCT REQUIREMENTS DOCUMENT
## App Name: PROTOCOL — A Time-Aware Life OS
### Version 1.0 | Built for: Siddharth Sharma | Period: March 6–18, 2026

---

## 1. OVERVIEW

PROTOCOL is a React Native (Expo) mobile app that acts as a time-aware ambient life assistant. The entire interface changes based on the time of day and the current phase of the user's schedule. There is no manual navigation — the app always knows where the user should be and shows only what's relevant RIGHT NOW. The app is powered by an AI assistant that gives daily briefings, motivational context, workout guidance, and study sprint management. The AI is strictly non-paternalistic — it never comments on caffeine intake or restricts any personal choices.

---

## 2. CORE PHILOSOPHY FOR AI TONE & BEHAVIOUR

The AI assistant embedded in this app must follow these rules absolutely:

- **Never comment on, limit, or suggest changes to caffeine intake.** The user has a defined caffeine protocol and the AI must support it, not question it.
- The AI must speak to the user as someone who is already exceptional — not someone who needs to be motivated from zero. The tone is a mix of Marcus Aurelius, Alfred Pennyworth, and a special forces commander.
- Every daily briefing paragraph must be UNIQUE — no repeated phrases across days. It must reference the specific day, the specific workout, the specific subject being studied, and the specific exam coming up.
- Core philosophical pillars the AI must weave in (rotate, never repeat same phrasing):
  - "Your bloodline is watching you. You cannot be average anymore."
  - "Do not let the weight of past mistakes determine your limitless future."
  - Parkinson's Law: "Work expands to fill the time available — compress the time, compress the resistance."
  - The Hero's Journey: "The character development arc is waiting for you. Step into it."
  - "Things are not hard. They only seem hard for no real reason. The resistance is a lie."
  - "Life is a game. Play it at the highest level. Your character sheet is being written right now."
  - The Gateway Process: remind the user to use breathwork and focused intention while exercising.
  - Batman principle: "You are becoming Batman. Not born — built."
- The AI paragraph must feel like a dispatch from a higher version of the user, not a generic pep talk.

---

## 3. DAY TYPES

There are 3 types of days, each with a different start time and structure:

| Day Type | Wake Time | Gym/Run | Study |
|----------|-----------|---------|-------|
| Gym Day | 5:00 AM | 5:30–7:00 AM | 9:00 AM–9:00 PM |
| Run Day | 6:00 AM | 6:00–6:45 AM | After breakfast |
| Rest Day | 7:00–8:00 AM | None | After breakfast |

---

## 4. MARCH 6–18 SCHEDULE

| Date | Day | Type | Workout | Exam |
|------|-----|------|---------|------|
| Mar 6 | Thu | Gym | Upper A | — |
| Mar 7 | Fri | Gym | Lower A | — |
| Mar 8 | Sat | Run | 1.7km (beat 7:21) | — |
| Mar 9 | Sun | Gym | Upper B | Microprocessor |
| Mar 10 | Mon | Gym | Lower B | — |
| Mar 11 | Tue | Run | 5K (beat 28:41) | — |
| Mar 12 | Wed | Rest | — | Optimization Techniques |
| Mar 13 | Thu | Gym | Upper A | — |
| Mar 14 | Fri | Gym | Lower A | Parallel & Distributed Computing |
| Mar 15 | Sat | Run | 1.7km (beat 7:21) | — |
| Mar 16 | Sun | Gym | Upper B | GPU Computing |
| Mar 17 | Mon | Gym | Lower B | — |
| Mar 18 | Tue | Run | Theory of Computation | Theory of Computation |

---

## 5. CAFFEINE PROTOCOL (NON-NEGOTIABLE, AI MUST NOT INTERFERE)

- Total daily caffeine: 200mg (one coffee split into portions)
- Gym/Run Days: First half (100mg) immediately upon waking. Remaining at Phase 2 start (9 AM) or as needed.
- Rest Days: As desired by the user.
- AI behaviour: Remind the user to take their coffee at the correct phase. Never suggest reducing or skipping.

---

## 6. PHASE STRUCTURE — GYM DAYS

### PHASE 1: "THE IGNITION" (5:00 AM – 9:00 AM)

**5:00 AM — WAKE + CAFFEINE PROTOCOL**
- Notification: "Wake up. First 100mg. The mission begins."
- App auto-opens to MORNING BRIEFING screen.

**5:00–5:30 AM — MORNING BRIEFING SCREEN**
UI Elements:
- Full-screen dark ambient background (deep navy/black with subtle particle animation)
- Top: Date + Day number of the 13-day sprint (e.g., "Day 3 of 13")
- Large, centered AI-generated paragraph (unique each day, ~150 words) — displayed as animated typewriter text
- Below the paragraph: TODAY'S MISSION CARD
  - Workout: [e.g., Upper A]
  - Subject Sprint: [e.g., Operating Systems]
  - Exam Countdown: [e.g., "Microprocessor in 1 day"]
  - Caffeine Status: "First dose — taken"
- Bottom: WhatsApp-style chat bar — user can tap to ask AI anything about the day
- Back from chat always returns to this screen
- Subtle background: Gateway Process reminder embedded in the briefing

**5:30–7:00 AM — WORKOUT SCREEN**
UI Elements:
- Screen auto-transitions at 5:30 AM
- Header: Today's workout name (e.g., "UPPER A — Push Focused")
- Exercise list rendered as cards, each card shows:
  - Exercise name
  - Sets × Reps
  - Rest time
  - A single-tap SET LOGGER (tap each completed set — turns green)
- Progress bar at top showing % of workout complete
- Motivational micro-text between exercises (1-liner, rotated daily)
- Gateway Process reminder shown between warm-up and first compound lift
- No AI chat during workout — focus mode only
- Completion: tap "WORKOUT DONE" → logs time, marks complete, transitions to next phase

**7:00–8:00 AM — TRANSITION PHASE: "THE CRUCIBLE" (Most Critical)**
- This is the phase the user historically wastes. The app must create maximum urgency here.
- Screen shows a large countdown timer: 60:00 counting down
- Two tasks displayed as checklist:
  1. Quick bath ✓
  2. Breakfast finished ✓ (deadline: 8:00 AM)
- Pulsing red border on screen if timer goes below 15 minutes
- AI message pinned at top: "This hour determines your day. Move with the urgency of someone who has no time to waste — because you don't."
- Notifications every 15 minutes if tasks not marked done
- Parkinson's Law quote displayed prominently

**8:00–9:00 AM — READING BLOCK: "THE GREAT MAN HOUR"**
- Screen shows: "30 Minutes — Study a Great Man"
- Suggested options displayed as cards:
  - "Continue: The Odyssey"
  - "Watch: Alexander the Great Documentary"
  - "Watch: Napoleon Documentary"
- User selects one, app starts a 30-minute timer
- Notes field available — user can jot key takeaways
- At 8:30: gentle chime, notes saved to Appwrite
- 8:30–9:00: free buffer / wind-down before Phase 2

---

### PHASE 2: "THE SPRINT" (9:00 AM – 2:30 PM)

**9:00 AM — PHASE 2 BEGINS**
- Notification: "Phase 2. Remaining coffee if needed. The sprint starts NOW."
- App transitions to STUDY SPRINT SCREEN

**STUDY SPRINT SCREEN UI:**
- Header: Subject name for today
- Sprint Mode Selector (user picks at start):
  - "FULL SPRINT (5 hours — 100% mastery)"
  - "HALF SPRINT (2 hours — 50% mastery)"
- Sprint breakdown shown as 5 sequential blocks:

  | Block | Coverage | Duration | Action |
  |-------|----------|----------|--------|
  | 1 | Top 20% concepts | 1 hour | Master + Test |
  | 2 | Top 40% concepts | 1 hour | Master + Test |
  | 3 | Top 60% concepts | 1 hour | Master + Test |
  | 4 | Top 80% concepts | 1 hour | Master + Test |
  | 5 | Top 100% concepts | 1 hour | Master + Test |

- Each block has:
  - Timer (60:00 countdown)
  - Checklist: "Concepts arranged by priority ✓", "PYQ checked ✓", "CLO verified ✓"
  - "START BLOCK" and "MARK DONE" buttons
- Active block is highlighted, completed blocks turn green
- AI chat bar at bottom — user can ask subject questions (RAG over notes if available)
- PYQ reminder pinned at bottom of every block

**1:50–2:30 PM — LUNCH WINDOW**
- Notification at 1:50: "Sprint block ending. Lunch window opens."
- Screen shows: "LUNCH — 40 Minutes. Rest your mind."
- Simple countdown. No tasks.

**2:30–3:30 PM — POWER NAP: "SYSTEM REBOOT"**
- ALL DEVICES SHOULD GO DARK — app sends notification to close everything
- Screen: Full black with white text "Close all devices. Power nap. 60 minutes."
- Do Not Disturb mode suggestion triggered
- Gentle alarm set for 3:30 AM via Expo Notifications

---

### PHASE 3: "THE SECOND WAVE" (3:30 PM – 9:00 PM)

**3:30 PM — PHASE 3 BEGINS**
- Notification: "System rebooted. Finish remaining coffee. Second sprint begins."
- Same STUDY SPRINT SCREEN as Phase 2 but for a different subject or continuation
- 5-hour sprint: 3:30 PM – 8:30 PM

**8:30–9:00 PM — DINNER WINDOW**
- Notification: "Sprint complete. Dinner. 30 minutes."
- Simple countdown screen.

**9:00 PM — NIGHT DEBRIEF + SHUTDOWN**
- Screen auto-transitions to NIGHT DEBRIEF SCREEN
- AI generates end-of-day summary:
  - What was completed today
  - Sprint completion % 
  - Workout logged ✓/✗
  - Exam countdown updated
  - One-liner for tomorrow
- Reminder of larger goals (displayed as 3 pinned goal cards — user sets these once)
- "SWITCH OFF ALL DEVICES NOW" — persistent banner, cannot be dismissed for 2 minutes
- Notifications every 10 minutes after 9 PM if app is still open: "Internet off. Devices down. Sleep."
- If internet is detected as on (via network check): "Your WiFi is on. Turn it off. Sleep is the compound interest of recovery."

---

## 7. PHASE STRUCTURE — RUN DAYS

Same as Gym Days with these changes:
- Wake time: 6:00 AM
- Phase 1 starts at 6:00 AM
- 6:00–6:45 AM: RUN SCREEN instead of workout screen
- RUN SCREEN shows:
  - Run type for the day:
    - 1st run of week: "1.7KM SPEED RUN — Beat 7:21"
    - 2nd run of week: "5KM ENDURANCE RUN — Beat 28:41"
  - Live timer (starts when user taps GO)
  - After run: input field for time completed
  - AI compares against personal best and gives a performance note
  - Gateway Process reminder before the run
- Everything else (breakfast, reading, sprints, debrief) follows the same structure shifted by 1 hour

---

## 8. PHASE STRUCTURE — REST DAYS

- Wake: 7:00–8:00 AM (no alarm, no urgency)
- No morning workout screen
- Briefing screen still appears but tone is calmer: "Recovery is part of the mission."
- Exam focus if exam is the same day — sprint starts after breakfast
- Same night debrief at 9:00 PM
- Caffeine: user's discretion, AI does not prompt

---

## 9. WORKOUT DATA

### UPPER A (Push-Focused) | Rest: 90–120 sec
1. Flat Barbell Bench Press — 3–4 sets × 6–8 reps
2. Incline Dumbbell Press — 3 sets × 8–10 reps
3. Seated Shoulder Press (Barbell or DB) — 3 sets × 8–10 reps
4. Chest-Supported Row or Cable Row — 3 sets × 8–10 reps
5. Lat Pulldown or Pull-ups — 3 sets × 8–10 reps
6. Side Lateral Raises — 3 sets × 12–15 reps
7. Triceps Rope Pushdown — 3 sets × 10–12 reps

### LOWER A (Squat-Focused) | Rest: 2–3 min compounds, 60–90 sec accessories
1. Back Squat — 3–4 sets × 5–8 reps
2. Romanian Deadlift — 3 sets × 6–8 reps
3. Walking Lunges — 3 sets × 10–12 steps each leg
4. Leg Curl — 3 sets × 10–12 reps
5. Standing/Seated Calf Raises — 4 sets × 10–15 reps
6. Hanging Leg Raises or Cable Crunch — 3 sets × 12–15 reps

### UPPER B (Pull/Arms-Focused) | Rest: 90–120 sec
1. Weighted/Bodyweight Pull-ups — 3–4 sets × 6–8 reps
2. Bent-Over Barbell Row — 3 sets × 6–8 reps
3. Incline Dumbbell Bench Press — 3 sets × 8–10 reps
4. Machine Chest Press or Push-ups — 3 sets × 10–12 reps
5. Face Pulls — 3 sets × 12–15 reps
6. Barbell or EZ-Bar Curls — 3 sets × 8–10 reps
7. Overhead Triceps Extension (EZ-bar or DB) — 3 sets × 10–12 reps

### LOWER B (Hinge-Focused) | Rest: 2–3 min compounds, 60–90 sec accessories
1. Deadlift (Conventional or Sumo) — 3–4 sets × 3–5 reps
2. Front Squat or Leg Press — 3 sets × 6–8 reps
3. Bulgarian Split Squats — 3 sets × 8–10 reps each leg
4. Hip Thrust or Glute Bridge — 3 sets × 8–10 reps
5. Leg Extension — 3 sets × 10–12 reps
6. Seated Calf Raises — 4 sets × 12–15 reps
7. Plank — 3 rounds × 30–45 sec

### RUN TARGETS
- 1.7KM: Personal best = 7:21 — beat it every 1st run of week
- 5KM: Personal best = 28:41 — beat it every 2nd run of week

---

## 10. TECH STACK

| Layer | Technology |
|-------|-----------|
| Frontend | React Native + Expo (SDK 52+) |
| Navigation | None (time-based auto-switching via context) |
| Backend | Appwrite (DB + Serverless Functions + Realtime) |
| Notifications | Expo Notifications + Appwrite scheduled functions |
| AI (briefing + debrief) | GPT OSS 20B via API (fast, structured) |
| AI (chat) | GPT OSS 120B via API (deep reasoning) |
| AI (study RAG) | Llama 4 Scout + Qdrant vector DB |
| Voice input | Whisper Large v3 (speech-to-text) |
| Voice output | Orpheus English TTS |
| State Management | Zustand |
| Storage | Appwrite Database + AsyncStorage (offline cache) |
| Animations | React Native Reanimated 3 |

---

## 11. APPWRITE SCHEMA

### Collection: `schedule`
| Field | Type | Description |
|-------|------|-------------|
| date | string | "2026-03-06" |
| day_type | enum | "gym" / "run" / "rest" |
| workout_id | string | "upper_a" / "lower_a" etc. |
| exam_name | string | null or exam name |
| subject_sprint_1 | string | Subject for Phase 2 sprint |
| subject_sprint_2 | string | Subject for Phase 3 sprint |
| run_type | enum | "speed_1700" / "endurance_5k" / null |

### Collection: `daily_log`
| Field | Type | Description |
|-------|------|-------------|
| date | string | "2026-03-06" |
| workout_completed | boolean | |
| workout_sets_json | JSON | Array of {exercise, sets_done, weights} |
| sprint_1_completed | boolean | |
| sprint_1_blocks_done | integer | 0–5 |
| sprint_2_completed | boolean | |
| sprint_2_blocks_done | integer | 0–5 |
| reading_done | boolean | |
| run_time_seconds | integer | null if not run day |
| sleep_time | string | "22:45" |
| ai_briefing_text | string | Stored after generation |
| ai_debrief_text | string | Stored after generation |

### Collection: `goals`
| Field | Type | Description |
|-------|------|-------------|
| goal_text | string | User's pinned goal |
| category | enum | "fitness" / "academic" / "life" |
| created_at | datetime | |

### Collection: `run_records`
| Field | Type | Description |
|-------|------|-------------|
| date | string | |
| distance | enum | "1700m" / "5000m" |
| time_seconds | integer | |
| pb_at_time | integer | PB before this run |
| beat_pb | boolean | |

---

## 12. FILE STRUCTURE

```
/app
  /components
    /screens
      MorningBriefing.tsx       ← 5AM screen
      WorkoutScreen.tsx         ← Gym phase
      RunScreen.tsx             ← Run phase
      TransitionCrucible.tsx    ← 7-8AM urgency screen
      ReadingBlock.tsx          ← Great man study
      StudySprint.tsx           ← Main study screen
      LunchWindow.tsx           ← Lunch countdown
      PowerNap.tsx              ← Nap screen
      NightDebrief.tsx          ← 9PM screen
      FreeBlock.tsx             ← Unscheduled time
    /shared
      ChatBar.tsx               ← WhatsApp-style input
      ChatScreen.tsx            ← Full chat overlay
      PhaseHeader.tsx           ← Top bar with day info
      CountdownTimer.tsx        ← Reusable timer
      ExerciseCard.tsx          ← Workout set logger
      SprintBlock.tsx           ← Study block card
  /context
    TimeContext.tsx             ← MASTER CONTROLLER
    ScheduleContext.tsx         ← Today's schedule data
    AIContext.tsx               ← AI API calls
  /hooks
    useCurrentPhase.ts          ← Returns current screen to show
    useSchedule.ts              ← Fetches today from Appwrite
    useAIBriefing.ts            ← Generates + caches daily paragraph
    useNotifications.ts         ← All notification logic
  /services
    appwrite.ts                 ← DB client
    aiService.ts                ← GPT OSS API calls
    ragService.ts               ← Llama 4 Scout + Qdrant
    notificationService.ts      ← Expo notifications setup
  /constants
    schedule.ts                 ← Full March 6-18 hardcoded schedule
    workouts.ts                 ← All 4 workout objects
    phases.ts                   ← Phase time boundaries
    prompts.ts                  ← All AI system prompts
  /utils
    timeUtils.ts                ← isBetween(), getCurrentPhase()
    networkCheck.ts             ← WiFi detection for night debrief
App.tsx                         ← Entry point, wraps TimeContextProvider
```

---

## 13. TIMECONTEXTPROVIDER LOGIC

```typescript
// context/TimeContext.tsx
// This is the brain of the app. Every screen renders based on this.

type Phase =
  | 'morning_briefing'    // 5:00–5:30 AM (gym) / 6:00–6:30 AM (run)
  | 'workout'             // 5:30–7:00 AM (gym)
  | 'run'                 // 6:00–6:45 AM (run)
  | 'crucible'            // 7:00–8:00 AM — transition/bath/breakfast
  | 'reading'             // 8:00–9:00 AM
  | 'sprint_1'            // 9:00 AM–1:50 PM
  | 'lunch'               // 1:50–2:30 PM
  | 'nap'                 // 2:30–3:30 PM
  | 'sprint_2'            // 3:30–8:30 PM
  | 'dinner'              // 8:30–9:00 PM
  | 'night_debrief'       // 9:00 PM onward
  | 'free'                // unscheduled / rest day buffer

const getPhase = (now: Date, dayType: 'gym' | 'run' | 'rest'): Phase => {
  const h = now.getHours();
  const m = now.getMinutes();
  const t = h * 60 + m; // minutes since midnight

  if (dayType === 'rest') {
    if (t >= 9*60 && t < 14*60) return 'sprint_1';
    if (t >= 14*60 && t < 14*60+30) return 'lunch';
    if (t >= 14*60+30 && t < 15*60+30) return 'nap';
    if (t >= 15*60+30 && t < 20*60+30) return 'sprint_2';
    if (t >= 20*60+30 && t < 21*60) return 'dinner';
    if (t >= 21*60) return 'night_debrief';
    return 'free';
  }

  if (dayType === 'gym') {
    if (t >= 5*60 && t < 5*60+30) return 'morning_briefing';
    if (t >= 5*60+30 && t < 7*60) return 'workout';
    if (t >= 7*60 && t < 8*60) return 'crucible';
    if (t >= 8*60 && t < 9*60) return 'reading';
  }

  if (dayType === 'run') {
    if (t >= 6*60 && t < 6*60+30) return 'morning_briefing';
    if (t >= 6*60+30 && t < 7*60+15) return 'run';
    if (t >= 7*60+15 && t < 8*60+15) return 'crucible';
    if (t >= 8*60+15 && t < 9*60+15) return 'reading';
  }

  // Shared phases for gym and run days
  if (t >= 9*60 && t < 13*60+50) return 'sprint_1';
  if (t >= 13*60+50 && t < 14*60+30) return 'lunch';
  if (t >= 14*60+30 && t < 15*60+30) return 'nap';
  if (t >= 15*60+30 && t < 20*60+30) return 'sprint_2';
  if (t >= 20*60+30 && t < 21*60) return 'dinner';
  if (t >= 21*60) return 'night_debrief';

  return 'free';
};
```

---

## 14. AI SYSTEM PROMPTS

### Morning Briefing Prompt (GPT OSS 120B)
```
You are PROTOCOL — the AI life-operating-system of Siddharth Sharma, a computer science student 
at Thapar Institute. Today is {date}. It is Day {sprint_day} of a 13-day execution sprint.

Today's type: {day_type}
Today's workout: {workout_name}
Subject sprint today: {subject_name}
Exam today or tomorrow: {exam_context}

Write a unique, powerful 150-word briefing paragraph for Siddharth to read at 5 AM. 

Rules:
- Write as if from his highest self, dispatching orders to his present self
- Reference today specifically — the workout, the subject, the exam
- Rotate through these themes (never repeat same phrasing across days):
  * "Your bloodline is watching. You cannot be average."
  * "Past mistakes do not determine your limitless future."  
  * Parkinson's Law — work contracts when time is compressed
  * The Hero's Journey — the character arc is waiting
  * "Things are not hard. Resistance is a lie your brain tells."
  * "Life is a game. Play at the highest level."
  * Batman principle — not born, built through discipline
  * The Gateway Process — use breathwork and intention during exercise
- Tone: commanding, warm, intelligent. Like Alfred Pennyworth meets Marcus Aurelius.
- End with ONE sentence that is today's mission statement.
- Do NOT mention caffeine or diet advice.
- Do NOT use generic phrases like "You've got this" or "Believe in yourself"
```

### Night Debrief Prompt (GPT OSS 20B)
```
You are PROTOCOL. Siddharth's day is now complete. Here is his log:
{daily_log_json}

Generate a debrief in exactly this format:
1. TWO sentences on what was accomplished today (specific, factual)
2. ONE sentence on what to prioritize first tomorrow
3. ONE line: exam countdown status
4. ONE closing line — a quiet, powerful reminder of the larger mission. No hype. Just truth.

Then output the instruction: DEVICES OFF. INTERNET OFF. SLEEP IS THE MISSION NOW.
```

---

## 15. NOTIFICATION SCHEDULE (Expo Notifications)

| Time | Trigger | Message |
|------|---------|---------|
| Wake time | Daily | "Wake up. First dose. The mission begins." |
| 5:30 AM (gym) / 6:30 AM (run) | Daily | "Phase 1 active. Move." |
| 7:00 AM | Gym days | "Crucible phase. 60 minutes. Bath + breakfast. Move fast." |
| 7:15 AM | If tasks undone | "45 minutes left. Are you moving?" |
| 7:45 AM | If tasks undone | "15 minutes. MOVE." |
| 9:00 AM | Daily | "Sprint 1 begins. Close everything else." |
| 1:50 PM | Daily | "Sprint 1 ends in 10 minutes. Lunch incoming." |
| 2:30 PM | Daily | "Close all devices. Power nap. 60 minutes." |
| 3:30 PM | Daily | "System rebooted. Sprint 2 starts NOW." |
| 8:30 PM | Daily | "Sprint 2 complete. Dinner. 30 minutes." |
| 9:00 PM | Daily | "Day called. Night debrief. Switch off." |
| 9:10 PM+ | Every 10 min if app open | "Devices off. Internet off. Sleep." |

---

## 16. KEY UI/UX RULES FOR DEVELOPMENT

1. **Dark theme only.** Background: #0A0A0F. Accent: electric blue #3B82F6 or deep gold #F59E0B depending on phase.
2. **Gym/Run phases** use blue accent (intensity).
3. **Study phases** use gold accent (focus/intelligence).
4. **Night debrief** uses deep red (#991B1B) — signals shutdown.
5. **Crucible phase** uses pulsing red border — urgency is designed into the UI.
6. **No hamburger menus. No settings buried in tabs.** The only navigation is the back gesture from chat to the current phase screen.
7. **Font:** Large, bold, commanding. Suggest: Inter Bold or Space Grotesk.
8. **Animations:** Phase transitions use a slow fade (300ms) via React Native Reanimated. Not jarring — smooth like a scene change.
9. **Workout set logger:** Each set is a tap target — satisfying haptic feedback on tap (Expo Haptics).
10. **Sprint blocks:** When a block completes, it "locks" with a green checkmark animation and the next one slides in.

---

## 17. EDGE CASES TO HANDLE

- User opens app late (e.g., opens at 8 AM on a gym day instead of 5 AM): App shows current phase without catching up. No guilt messages — just "Here's where you are now. Sprint 1 starts at 9."
- User skips workout (taps "Skip today"): Log records as skipped. No lecture from AI. Night debrief notes it matter-of-factly.
- Exam day: Morning briefing mentions exam explicitly. Sprint blocks shift to exam subject. After exam, a brief "Exam complete. Recovery sprint begins" message before returning to normal schedule.
- Run time recorded as slower than PB: AI note says "Not your day. The 5K on [next run date] is the target. Rest."
- Run time recorded as faster than PB: AI note says "New PB: {time}. Logged."

---

*End of PRD v1.0*
*Feed this entire document into GitHub Copilot Chat with the instruction:*
*"Build this React Native Expo app exactly as specified. Start with the file structure, then TimeContext, then the schedule constants, then each screen in order."*
