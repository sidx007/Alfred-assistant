export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
}

export interface Workout {
  id: string;
  name: string;
  subtitle: string;
  exercises: Exercise[];
}

export const WORKOUTS: Record<string, Workout> = {
  upper_a: {
    id: 'upper_a',
    name: 'UPPER A',
    subtitle: 'Push Focused',
    exercises: [
      { name: 'Flat Barbell Bench Press', sets: 4, reps: '6–8', rest: '90–120 sec' },
      { name: 'Incline Dumbbell Press', sets: 3, reps: '8–10', rest: '90 sec' },
      { name: 'Seated Shoulder Press (Barbell or DB)', sets: 3, reps: '8–10', rest: '90 sec' },
      { name: 'Chest-Supported Row or Cable Row', sets: 3, reps: '8–10', rest: '90 sec' },
      { name: 'Lat Pulldown or Pull-ups', sets: 3, reps: '8–10', rest: '90 sec' },
      { name: 'Side Lateral Raises', sets: 3, reps: '12–15', rest: '60 sec' },
      { name: 'Triceps Rope Pushdown', sets: 3, reps: '10–12', rest: '60 sec' },
    ],
  },
  lower_a: {
    id: 'lower_a',
    name: 'LOWER A',
    subtitle: 'Squat Focused',
    exercises: [
      { name: 'Back Squat', sets: 4, reps: '5–8', rest: '2–3 min' },
      { name: 'Romanian Deadlift', sets: 3, reps: '6–8', rest: '2 min' },
      { name: 'Walking Lunges', sets: 3, reps: '10–12 each leg', rest: '90 sec' },
      { name: 'Leg Curl', sets: 3, reps: '10–12', rest: '60–90 sec' },
      { name: 'Standing/Seated Calf Raises', sets: 4, reps: '10–15', rest: '60 sec' },
      { name: 'Hanging Leg Raises or Cable Crunch', sets: 3, reps: '12–15', rest: '60 sec' },
    ],
  },
  upper_b: {
    id: 'upper_b',
    name: 'UPPER B',
    subtitle: 'Pull / Arms Focused',
    exercises: [
      { name: 'Weighted/Bodyweight Pull-ups', sets: 4, reps: '6–8', rest: '90–120 sec' },
      { name: 'Bent-Over Barbell Row', sets: 3, reps: '6–8', rest: '90 sec' },
      { name: 'Incline Dumbbell Bench Press', sets: 3, reps: '8–10', rest: '90 sec' },
      { name: 'Machine Chest Press or Push-ups', sets: 3, reps: '10–12', rest: '60 sec' },
      { name: 'Face Pulls', sets: 3, reps: '12–15', rest: '60 sec' },
      { name: 'Barbell or EZ-Bar Curls', sets: 3, reps: '8–10', rest: '90 sec' },
      { name: 'Overhead Triceps Extension (EZ-bar or DB)', sets: 3, reps: '10–12', rest: '60 sec' },
    ],
  },
  lower_b: {
    id: 'lower_b',
    name: 'LOWER B',
    subtitle: 'Hinge Focused',
    exercises: [
      { name: 'Deadlift (Conventional or Sumo)', sets: 4, reps: '3–5', rest: '2–3 min' },
      { name: 'Front Squat or Leg Press', sets: 3, reps: '6–8', rest: '2 min' },
      { name: 'Bulgarian Split Squats', sets: 3, reps: '8–10 each leg', rest: '90 sec' },
      { name: 'Hip Thrust or Glute Bridge', sets: 3, reps: '8–10', rest: '90 sec' },
      { name: 'Leg Extension', sets: 3, reps: '10–12', rest: '60–90 sec' },
      { name: 'Seated Calf Raises', sets: 4, reps: '12–15', rest: '60 sec' },
      { name: 'Plank', sets: 3, reps: '30–45 sec', rest: '60 sec' },
    ],
  },
};

export const RUN_TARGETS = {
  speed_1700: { distance: '1.7KM', target: '7:21', targetSeconds: 441, label: 'SPEED RUN — Beat 7:21' },
  endurance_5k: { distance: '5KM', target: '28:41', targetSeconds: 1721, label: 'ENDURANCE RUN — Beat 28:41' },
};

export const MOTIVATIONAL_MICRO = [
  'The iron never lies to you.',
  'Every rep is a vote for your future self.',
  'Breathe. Focus. Execute.',
  'Not born — built. One set at a time.',
  'The resistance is a lie. Push through it.',
  'Your bloodline is watching. Lift accordingly.',
  'Compress the time. Compress the resistance.',
  "The hero's arc bends through reps like this one.",
  'Gateway Process: breathwork between sets. Intention, always.',
  "Batman didn't find his strength. He built it.",
];
