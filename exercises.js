// Comprehensive exercise database
const EXERCISES = [
    // Chest
    { name: "Barbell Bench Press", category: "chest", emoji: "💪" },
    { name: "Dumbbell Bench Press", category: "chest", emoji: "💪" },
    { name: "Incline Bench Press", category: "chest", emoji: "💪" },
    { name: "Decline Bench Press", category: "chest", emoji: "💪" },
    { name: "Push-ups", category: "chest", emoji: "🔥" },
    { name: "Dips", category: "chest", emoji: "🔥" },
    { name: "Cable Flyes", category: "chest", emoji: "💪" },
    { name: "Dumbbell Flyes", category: "chest", emoji: "💪" },
    { name: "Incline Dumbbell Flyes", category: "chest", emoji: "💪" },
    { name: "Pec Deck Machine", category: "chest", emoji: "💪" },

    // Back
    { name: "Deadlift", category: "back", emoji: "⚡" },
    { name: "Pull-ups", category: "back", emoji: "🔥" },
    { name: "Chin-ups", category: "back", emoji: "🔥" },
    { name: "Barbell Row", category: "back", emoji: "💪" },
    { name: "Dumbbell Row", category: "back", emoji: "💪" },
    { name: "Lat Pulldown", category: "back", emoji: "💪" },
    { name: "Seated Cable Row", category: "back", emoji: "💪" },
    { name: "T-Bar Row", category: "back", emoji: "💪" },
    { name: "Face Pulls", category: "back", emoji: "💪" },
    { name: "Rack Pulls", category: "back", emoji: "💪" },
    { name: "Pendlay Row", category: "back", emoji: "💪" },

    // Legs
    { name: "Barbell Squat", category: "legs", emoji: "🦵" },
    { name: "Front Squat", category: "legs", emoji: "🦵" },
    { name: "Leg Press", category: "legs", emoji: "🦵" },
    { name: "Lunges", category: "legs", emoji: "🦵" },
    { name: "Bulgarian Split Squat", category: "legs", emoji: "🦵" },
    { name: "Romanian Deadlift", category: "legs", emoji: "🦵" },
    { name: "Leg Curl", category: "legs", emoji: "🦵" },
    { name: "Leg Extension", category: "legs", emoji: "🦵" },
    { name: "Calf Raise", category: "legs", emoji: "🦵" },
    { name: "Seated Calf Raise", category: "legs", emoji: "🦵" },
    { name: "Hack Squat", category: "legs", emoji: "🦵" },
    { name: "Goblet Squat", category: "legs", emoji: "🦵" },

    // Shoulders
    { name: "Overhead Press", category: "shoulders", emoji: "💪" },
    { name: "Dumbbell Shoulder Press", category: "shoulders", emoji: "💪" },
    { name: "Lateral Raise", category: "shoulders", emoji: "💪" },
    { name: "Front Raise", category: "shoulders", emoji: "💪" },
    { name: "Rear Delt Fly", category: "shoulders", emoji: "💪" },
    { name: "Shrugs", category: "shoulders", emoji: "💪" },
    { name: "Arnold Press", category: "shoulders", emoji: "💪" },
    { name: "Upright Row", category: "shoulders", emoji: "💪" },
    { name: "Cable Lateral Raise", category: "shoulders", emoji: "💪" },

    // Biceps
    { name: "Barbell Curl", category: "biceps", emoji: "💪" },
    { name: "Dumbbell Curl", category: "biceps", emoji: "💪" },
    { name: "Hammer Curl", category: "biceps", emoji: "💪" },
    { name: "Preacher Curl", category: "biceps", emoji: "💪" },
    { name: "Cable Curl", category: "biceps", emoji: "💪" },
    { name: "Concentration Curl", category: "biceps", emoji: "💪" },
    { name: "EZ Bar Curl", category: "biceps", emoji: "💪" },
    { name: "Incline Dumbbell Curl", category: "biceps", emoji: "💪" },

    // Triceps
    { name: "Tricep Dips", category: "triceps", emoji: "💪" },
    { name: "Close-Grip Bench Press", category: "triceps", emoji: "💪" },
    { name: "Tricep Pushdown", category: "triceps", emoji: "💪" },
    { name: "Overhead Tricep Extension", category: "triceps", emoji: "💪" },
    { name: "Skull Crushers", category: "triceps", emoji: "💪" },
    { name: "Cable Tricep Extension", category: "triceps", emoji: "💪" },
    { name: "Dumbbell Kickback", category: "triceps", emoji: "💪" },

    // Core
    { name: "Plank", category: "core", emoji: "🔥" },
    { name: "Side Plank", category: "core", emoji: "🔥" },
    { name: "Crunches", category: "core", emoji: "🔥" },
    { name: "Russian Twists", category: "core", emoji: "🔥" },
    { name: "Hanging Leg Raises", category: "core", emoji: "🔥" },
    { name: "Ab Wheel Rollout", category: "core", emoji: "🔥" },
    { name: "Cable Crunches", category: "core", emoji: "🔥" },
    { name: "Bicycle Crunches", category: "core", emoji: "🔥" },
    { name: "Mountain Climbers", category: "core", emoji: "🔥" },
    { name: "Leg Raises", category: "core", emoji: "🔥" },
];
