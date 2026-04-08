export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  targetMuscles: string[];
  secondaryMuscles: string[];
  equipment: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  instructions: string[];
  coachingCues: string[];
  defaultSets: number;
  defaultReps: string;
  category: "Strength" | "Cardio" | "Mobility" | "Compound";
}

export type MuscleGroup = "Chest" | "Back" | "Shoulders" | "Arms" | "Core" | "Legs" | "Full Body";

export const MUSCLE_GROUPS: MuscleGroup[] = ["Chest", "Back", "Shoulders", "Arms", "Core", "Legs", "Full Body"];

export const exercises: Exercise[] = [
  // CHEST
  {
    id: "bench-press",
    name: "Barbell Bench Press",
    muscleGroup: "Chest",
    targetMuscles: ["Pectoralis Major"],
    secondaryMuscles: ["Anterior Deltoids", "Triceps"],
    equipment: "Barbell, Bench",
    difficulty: "Intermediate",
    instructions: [
      "Lie flat on bench with feet on the floor",
      "Grip barbell slightly wider than shoulder width",
      "Unrack and lower bar to mid-chest",
      "Press bar up to full arm extension"
    ],
    coachingCues: ["Retract shoulder blades", "Keep wrists straight", "Drive through feet"],
    defaultSets: 4,
    defaultReps: "8-10",
    category: "Compound"
  },
  {
    id: "incline-db-press",
    name: "Incline Dumbbell Press",
    muscleGroup: "Chest",
    targetMuscles: ["Upper Pectoralis"],
    secondaryMuscles: ["Anterior Deltoids", "Triceps"],
    equipment: "Dumbbells, Incline Bench",
    difficulty: "Intermediate",
    instructions: [
      "Set bench to 30-45 degree incline",
      "Hold dumbbells at shoulder level",
      "Press up and slightly inward",
      "Lower under control to chest level"
    ],
    coachingCues: ["Don't flare elbows past 45°", "Squeeze at the top", "Control the negative"],
    defaultSets: 4,
    defaultReps: "10-12",
    category: "Compound"
  },
  {
    id: "cable-flyes",
    name: "Cable Chest Flyes",
    muscleGroup: "Chest",
    targetMuscles: ["Pectoralis Major"],
    secondaryMuscles: ["Anterior Deltoids"],
    equipment: "Cable Machine",
    difficulty: "Beginner",
    instructions: [
      "Set cables at shoulder height",
      "Step forward with slight lean",
      "Bring handles together in hugging motion",
      "Return slowly to start position"
    ],
    coachingCues: ["Slight bend in elbows", "Squeeze chest at peak", "Keep core tight"],
    defaultSets: 3,
    defaultReps: "12-15",
    category: "Strength"
  },
  {
    id: "push-ups",
    name: "Push-Ups",
    muscleGroup: "Chest",
    targetMuscles: ["Pectoralis Major"],
    secondaryMuscles: ["Triceps", "Anterior Deltoids", "Core"],
    equipment: "Bodyweight",
    difficulty: "Beginner",
    instructions: [
      "Start in plank position with hands shoulder-width apart",
      "Lower chest to ground by bending elbows",
      "Push back up to starting position",
      "Keep body in a straight line throughout"
    ],
    coachingCues: ["Engage core throughout", "Elbows at 45° angle", "Full range of motion"],
    defaultSets: 3,
    defaultReps: "15-20",
    category: "Compound"
  },
  {
    id: "dips",
    name: "Chest Dips",
    muscleGroup: "Chest",
    targetMuscles: ["Lower Pectoralis"],
    secondaryMuscles: ["Triceps", "Anterior Deltoids"],
    equipment: "Dip Bars",
    difficulty: "Intermediate",
    instructions: [
      "Grip dip bars and lift body",
      "Lean slightly forward",
      "Lower body until upper arms are parallel to ground",
      "Push back up to full extension"
    ],
    coachingCues: ["Lean forward for chest emphasis", "Keep elbows slightly flared", "Don't go too deep"],
    defaultSets: 3,
    defaultReps: "8-12",
    category: "Compound"
  },
  // BACK
  {
    id: "deadlift",
    name: "Conventional Deadlift",
    muscleGroup: "Back",
    targetMuscles: ["Erector Spinae", "Glutes"],
    secondaryMuscles: ["Hamstrings", "Traps", "Forearms"],
    equipment: "Barbell",
    difficulty: "Advanced",
    instructions: [
      "Stand with feet hip-width, bar over mid-foot",
      "Hinge at hips and grip bar outside knees",
      "Drive through floor keeping bar close to body",
      "Stand tall and lock out hips"
    ],
    coachingCues: ["Neutral spine always", "Push the floor away", "Bar stays close to shins"],
    defaultSets: 5,
    defaultReps: "5",
    category: "Compound"
  },
  {
    id: "barbell-row",
    name: "Barbell Bent-Over Row",
    muscleGroup: "Back",
    targetMuscles: ["Latissimus Dorsi", "Rhomboids"],
    secondaryMuscles: ["Biceps", "Rear Deltoids"],
    equipment: "Barbell",
    difficulty: "Intermediate",
    instructions: [
      "Hinge forward to 45-degree angle",
      "Grip barbell shoulder-width",
      "Pull bar to lower chest/upper abdomen",
      "Lower with control"
    ],
    coachingCues: ["Squeeze shoulder blades together", "Keep torso stable", "Drive elbows back"],
    defaultSets: 4,
    defaultReps: "8-10",
    category: "Compound"
  },
  {
    id: "pull-ups",
    name: "Pull-Ups",
    muscleGroup: "Back",
    targetMuscles: ["Latissimus Dorsi"],
    secondaryMuscles: ["Biceps", "Forearms", "Rear Deltoids"],
    equipment: "Pull-Up Bar",
    difficulty: "Intermediate",
    instructions: [
      "Hang from bar with overhand grip, slightly wider than shoulders",
      "Pull body up until chin clears the bar",
      "Lower yourself with control",
      "Fully extend arms at bottom"
    ],
    coachingCues: ["Initiate with lats, not arms", "Depress shoulders first", "Avoid kipping"],
    defaultSets: 4,
    defaultReps: "6-10",
    category: "Compound"
  },
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    muscleGroup: "Back",
    targetMuscles: ["Latissimus Dorsi"],
    secondaryMuscles: ["Biceps", "Rhomboids"],
    equipment: "Cable Machine",
    difficulty: "Beginner",
    instructions: [
      "Sit with thighs secured under pad",
      "Grip bar wider than shoulder width",
      "Pull bar to upper chest",
      "Return slowly to full stretch"
    ],
    coachingCues: ["Lead with elbows", "Lean back slightly", "Don't use momentum"],
    defaultSets: 4,
    defaultReps: "10-12",
    category: "Strength"
  },
  {
    id: "face-pulls",
    name: "Face Pulls",
    muscleGroup: "Back",
    targetMuscles: ["Rear Deltoids", "Rhomboids"],
    secondaryMuscles: ["Traps", "Rotator Cuff"],
    equipment: "Cable Machine, Rope",
    difficulty: "Beginner",
    instructions: [
      "Set cable at face height with rope attachment",
      "Pull rope toward face, separating hands",
      "Externally rotate at end position",
      "Return slowly to start"
    ],
    coachingCues: ["Elbows high", "Squeeze shoulder blades", "Pull apart at the end"],
    defaultSets: 3,
    defaultReps: "15-20",
    category: "Strength"
  },
  // SHOULDERS
  {
    id: "ohp",
    name: "Overhead Press",
    muscleGroup: "Shoulders",
    targetMuscles: ["Anterior Deltoids", "Medial Deltoids"],
    secondaryMuscles: ["Triceps", "Upper Chest", "Core"],
    equipment: "Barbell",
    difficulty: "Intermediate",
    instructions: [
      "Unrack barbell at collarbone height",
      "Press overhead to full lockout",
      "Move head through as bar passes",
      "Lower under control to start"
    ],
    coachingCues: ["Brace core tight", "Squeeze glutes", "Stack wrists over elbows"],
    defaultSets: 4,
    defaultReps: "6-8",
    category: "Compound"
  },
  {
    id: "lateral-raises",
    name: "Lateral Raises",
    muscleGroup: "Shoulders",
    targetMuscles: ["Medial Deltoids"],
    secondaryMuscles: ["Traps"],
    equipment: "Dumbbells",
    difficulty: "Beginner",
    instructions: [
      "Stand with dumbbells at sides",
      "Raise arms out to sides until parallel to floor",
      "Slight bend in elbows throughout",
      "Lower slowly to starting position"
    ],
    coachingCues: ["Lead with elbows", "Thumbs slightly down", "Don't swing weight"],
    defaultSets: 4,
    defaultReps: "12-15",
    category: "Strength"
  },
  {
    id: "rear-delt-fly",
    name: "Rear Delt Fly",
    muscleGroup: "Shoulders",
    targetMuscles: ["Rear Deltoids"],
    secondaryMuscles: ["Rhomboids", "Traps"],
    equipment: "Dumbbells",
    difficulty: "Beginner",
    instructions: [
      "Bend forward at hips to 45 degrees",
      "Let dumbbells hang below",
      "Raise arms out to sides squeezing rear delts",
      "Lower with control"
    ],
    coachingCues: ["Pinch shoulder blades", "Keep slight elbow bend", "Don't use momentum"],
    defaultSets: 3,
    defaultReps: "12-15",
    category: "Strength"
  },
  {
    id: "arnold-press",
    name: "Arnold Press",
    muscleGroup: "Shoulders",
    targetMuscles: ["All Three Deltoid Heads"],
    secondaryMuscles: ["Triceps", "Traps"],
    equipment: "Dumbbells",
    difficulty: "Intermediate",
    instructions: [
      "Start with dumbbells at chin, palms facing you",
      "Rotate palms outward while pressing overhead",
      "Lock out at top with palms facing away",
      "Reverse the motion to return"
    ],
    coachingCues: ["Smooth rotation", "Full range of motion", "Don't arch lower back"],
    defaultSets: 4,
    defaultReps: "8-10",
    category: "Compound"
  },
  // ARMS
  {
    id: "barbell-curl",
    name: "Barbell Curl",
    muscleGroup: "Arms",
    targetMuscles: ["Biceps Brachii"],
    secondaryMuscles: ["Brachialis", "Forearms"],
    equipment: "Barbell / EZ-Bar",
    difficulty: "Beginner",
    instructions: [
      "Stand with barbell at arm's length",
      "Curl bar up by flexing at elbows",
      "Squeeze biceps at the top",
      "Lower under control to full extension"
    ],
    coachingCues: ["Keep elbows pinned to sides", "No swinging", "Full stretch at bottom"],
    defaultSets: 3,
    defaultReps: "10-12",
    category: "Strength"
  },
  {
    id: "hammer-curl",
    name: "Hammer Curls",
    muscleGroup: "Arms",
    targetMuscles: ["Brachialis", "Brachioradialis"],
    secondaryMuscles: ["Biceps"],
    equipment: "Dumbbells",
    difficulty: "Beginner",
    instructions: [
      "Hold dumbbells with neutral grip (palms facing in)",
      "Curl up keeping neutral wrist position",
      "Squeeze at the top",
      "Lower with control"
    ],
    coachingCues: ["Thumbs up throughout", "Alternate or simultaneous", "Keep elbows stationary"],
    defaultSets: 3,
    defaultReps: "10-12",
    category: "Strength"
  },
  {
    id: "tricep-pushdown",
    name: "Tricep Cable Pushdown",
    muscleGroup: "Arms",
    targetMuscles: ["Triceps"],
    secondaryMuscles: [],
    equipment: "Cable Machine",
    difficulty: "Beginner",
    instructions: [
      "Set cable high with straight bar or rope",
      "Grip and push down until arms are fully extended",
      "Squeeze triceps at bottom",
      "Return slowly to start"
    ],
    coachingCues: ["Elbows stay at sides", "Only forearms move", "Don't lean into it"],
    defaultSets: 3,
    defaultReps: "12-15",
    category: "Strength"
  },
  {
    id: "skull-crushers",
    name: "Skull Crushers",
    muscleGroup: "Arms",
    targetMuscles: ["Triceps"],
    secondaryMuscles: [],
    equipment: "EZ-Bar, Bench",
    difficulty: "Intermediate",
    instructions: [
      "Lie on bench holding EZ-bar overhead",
      "Lower bar toward forehead by bending elbows",
      "Keep upper arms perpendicular to floor",
      "Extend back to lockout"
    ],
    coachingCues: ["Only elbows move", "Control the weight", "Don't flare elbows"],
    defaultSets: 3,
    defaultReps: "10-12",
    category: "Strength"
  },
  // CORE
  {
    id: "plank",
    name: "Plank Hold",
    muscleGroup: "Core",
    targetMuscles: ["Rectus Abdominis", "Transverse Abdominis"],
    secondaryMuscles: ["Obliques", "Lower Back", "Shoulders"],
    equipment: "Bodyweight",
    difficulty: "Beginner",
    instructions: [
      "Start in forearm plank position",
      "Keep body in a straight line",
      "Hold position for prescribed time",
      "Breathe steadily throughout"
    ],
    coachingCues: ["Don't let hips sag", "Squeeze glutes", "Engage core fully"],
    defaultSets: 3,
    defaultReps: "30-60s",
    category: "Strength"
  },
  {
    id: "hanging-leg-raise",
    name: "Hanging Leg Raise",
    muscleGroup: "Core",
    targetMuscles: ["Lower Abs", "Hip Flexors"],
    secondaryMuscles: ["Obliques", "Forearms"],
    equipment: "Pull-Up Bar",
    difficulty: "Intermediate",
    instructions: [
      "Hang from bar with straight arms",
      "Raise legs until parallel or higher",
      "Lower slowly with control",
      "Avoid swinging"
    ],
    coachingCues: ["Posterior pelvic tilt at top", "Controlled descent", "Don't use momentum"],
    defaultSets: 3,
    defaultReps: "10-15",
    category: "Strength"
  },
  {
    id: "cable-woodchop",
    name: "Cable Woodchop",
    muscleGroup: "Core",
    targetMuscles: ["Obliques"],
    secondaryMuscles: ["Rectus Abdominis", "Shoulders"],
    equipment: "Cable Machine",
    difficulty: "Intermediate",
    instructions: [
      "Set cable at high position",
      "Stand sideways and grip handle",
      "Rotate torso diagonally downward",
      "Return with control, repeat all reps then switch sides"
    ],
    coachingCues: ["Rotate through core, not arms", "Keep arms extended", "Control the weight"],
    defaultSets: 3,
    defaultReps: "12-15 each side",
    category: "Strength"
  },
  {
    id: "ab-wheel-rollout",
    name: "Ab Wheel Rollout",
    muscleGroup: "Core",
    targetMuscles: ["Rectus Abdominis"],
    secondaryMuscles: ["Obliques", "Lower Back", "Shoulders"],
    equipment: "Ab Wheel",
    difficulty: "Advanced",
    instructions: [
      "Kneel on floor holding ab wheel in front",
      "Roll wheel forward extending body",
      "Go as far as possible while maintaining form",
      "Contract abs to pull back to start"
    ],
    coachingCues: ["Squeeze core entire time", "Don't arch lower back", "Go further as you progress"],
    defaultSets: 3,
    defaultReps: "8-12",
    category: "Strength"
  },
  // LEGS
  {
    id: "barbell-squat",
    name: "Barbell Back Squat",
    muscleGroup: "Legs",
    targetMuscles: ["Quadriceps", "Glutes"],
    secondaryMuscles: ["Hamstrings", "Core", "Erector Spinae"],
    equipment: "Barbell, Squat Rack",
    difficulty: "Intermediate",
    instructions: [
      "Position bar on upper traps/rear delts",
      "Unrack and step back, feet shoulder width",
      "Squat down until hips below knees",
      "Drive up through heels to standing"
    ],
    coachingCues: ["Chest up, back tight", "Knees track over toes", "Depth below parallel"],
    defaultSets: 5,
    defaultReps: "5",
    category: "Compound"
  },
  {
    id: "rdl",
    name: "Romanian Deadlift",
    muscleGroup: "Legs",
    targetMuscles: ["Hamstrings", "Glutes"],
    secondaryMuscles: ["Erector Spinae", "Forearms"],
    equipment: "Barbell / Dumbbells",
    difficulty: "Intermediate",
    instructions: [
      "Hold bar at hip level with straight arms",
      "Push hips back, lowering bar along thighs",
      "Feel deep hamstring stretch",
      "Drive hips forward to return"
    ],
    coachingCues: ["Soft knee bend throughout", "Bar stays close to legs", "Hip hinge, not squat"],
    defaultSets: 4,
    defaultReps: "8-10",
    category: "Compound"
  },
  {
    id: "leg-press",
    name: "Leg Press",
    muscleGroup: "Legs",
    targetMuscles: ["Quadriceps"],
    secondaryMuscles: ["Glutes", "Hamstrings"],
    equipment: "Leg Press Machine",
    difficulty: "Beginner",
    instructions: [
      "Sit in machine with back flat against pad",
      "Place feet shoulder-width on platform",
      "Release safety and lower sled toward chest",
      "Press back to near-full extension"
    ],
    coachingCues: ["Don't lock knees at top", "Keep lower back on pad", "Full range of motion"],
    defaultSets: 4,
    defaultReps: "10-12",
    category: "Compound"
  },
  {
    id: "bulgarian-split-squat",
    name: "Bulgarian Split Squat",
    muscleGroup: "Legs",
    targetMuscles: ["Quadriceps", "Glutes"],
    secondaryMuscles: ["Hamstrings", "Core"],
    equipment: "Dumbbells, Bench",
    difficulty: "Intermediate",
    instructions: [
      "Place rear foot on bench behind you",
      "Hold dumbbells at sides",
      "Lower until front thigh is parallel to floor",
      "Drive up through front heel"
    ],
    coachingCues: ["Keep torso upright", "Front knee over ankle", "Control the descent"],
    defaultSets: 3,
    defaultReps: "10-12 each leg",
    category: "Compound"
  },
  {
    id: "calf-raises",
    name: "Standing Calf Raises",
    muscleGroup: "Legs",
    targetMuscles: ["Gastrocnemius"],
    secondaryMuscles: ["Soleus"],
    equipment: "Smith Machine / Calf Raise Machine",
    difficulty: "Beginner",
    instructions: [
      "Stand on edge of platform with balls of feet",
      "Lower heels below platform for full stretch",
      "Rise up onto toes as high as possible",
      "Squeeze calves at the top, then lower"
    ],
    coachingCues: ["Full range of motion", "Pause at top for 1 second", "Slow negatives"],
    defaultSets: 4,
    defaultReps: "15-20",
    category: "Strength"
  },
  {
    id: "walking-lunges",
    name: "Walking Lunges",
    muscleGroup: "Legs",
    targetMuscles: ["Quadriceps", "Glutes"],
    secondaryMuscles: ["Hamstrings", "Core"],
    equipment: "Dumbbells / Bodyweight",
    difficulty: "Beginner",
    instructions: [
      "Stand tall holding dumbbells at sides",
      "Step forward into lunge position",
      "Lower until both knees at 90 degrees",
      "Drive through front foot and step forward with other leg"
    ],
    coachingCues: ["Keep torso upright", "Don't let knee pass toes", "Take controlled steps"],
    defaultSets: 3,
    defaultReps: "12 each leg",
    category: "Compound"
  },
  // FULL BODY
  {
    id: "clean-and-press",
    name: "Clean & Press",
    muscleGroup: "Full Body",
    targetMuscles: ["Shoulders", "Traps", "Quads"],
    secondaryMuscles: ["Glutes", "Core", "Forearms"],
    equipment: "Barbell",
    difficulty: "Advanced",
    instructions: [
      "Start with bar on floor, deadlift grip",
      "Pull bar explosively to shoulders (clean)",
      "Press overhead to full lockout",
      "Lower to shoulders then to floor"
    ],
    coachingCues: ["Explosive hip extension", "Catch in front rack", "Brace hard for press"],
    defaultSets: 4,
    defaultReps: "5",
    category: "Compound"
  },
  {
    id: "burpees",
    name: "Burpees",
    muscleGroup: "Full Body",
    targetMuscles: ["Full Body"],
    secondaryMuscles: ["Cardio"],
    equipment: "Bodyweight",
    difficulty: "Intermediate",
    instructions: [
      "Stand tall, then squat down placing hands on floor",
      "Jump feet back to plank position",
      "Perform a push-up",
      "Jump feet forward and explode upward"
    ],
    coachingCues: ["Full extension on jump", "Chest to floor on push-up", "Keep pace consistent"],
    defaultSets: 3,
    defaultReps: "10-15",
    category: "Cardio"
  },
  {
    id: "kettlebell-swing",
    name: "Kettlebell Swing",
    muscleGroup: "Full Body",
    targetMuscles: ["Glutes", "Hamstrings"],
    secondaryMuscles: ["Core", "Shoulders", "Forearms"],
    equipment: "Kettlebell",
    difficulty: "Intermediate",
    instructions: [
      "Stand with feet wider than shoulder width",
      "Hike kettlebell between legs",
      "Drive hips forward explosively",
      "Let bell swing to chest height, arms straight"
    ],
    coachingCues: ["It's a hip hinge, not a squat", "Arms are just along for the ride", "Squeeze glutes at top"],
    defaultSets: 4,
    defaultReps: "15-20",
    category: "Cardio"
  },
];

export function getExercisesByMuscleGroup(group: MuscleGroup): Exercise[] {
  return exercises.filter(e => e.muscleGroup === group);
}

export function searchExercises(query: string): Exercise[] {
  const q = query.toLowerCase();
  return exercises.filter(e =>
    e.name.toLowerCase().includes(q) ||
    e.targetMuscles.some(m => m.toLowerCase().includes(q)) ||
    e.equipment.toLowerCase().includes(q)
  );
}
