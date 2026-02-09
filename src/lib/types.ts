export type MuscleGroup =
    | 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';

export interface Exercise {
    id: string;
    name: string;
    category: string;
    muscleGroup: MuscleGroup;
    instructions: string[];
    tips: string[];
    icon: string;
}

export interface WorkoutExercise {
    exerciseId: string;
    sets: number;
    reps: string; // can be "12" or "8-12"
    rest: number; // in seconds
    weight?: number; // in kg
    notes?: string;
}

export interface WorkoutRoutine {
    id: string;
    name: string;
    description: string;
    exercises: WorkoutExercise[];
    createdAt: number;
}

export interface SetLog {
    reps: number;
    weight: number;
    completed: boolean;
    timestamp: number;
}

export interface ExerciseLog {
    exerciseId: string;
    sets: SetLog[];
}

export interface WorkoutLog {
    id: string;
    routineId: string;
    routineName: string;
    startTime: number;
    endTime: number;
    exercises: ExerciseLog[];
    totalVolume: number;
    caloriesBurned: number;
    xpGained: number;
}

export interface UserStats {
    weight: number;
    height: number;
    bodyFat?: number;
}

export interface UserProfile {
    name: string;
    level: number;
    xp: number;
    streak: number;
    lastWorkoutDate?: number;
    stats: UserStats;
    joinDate: number;
}

export interface AppState {
    user: UserProfile;
    routines: WorkoutRoutine[];
    logs: WorkoutLog[];
    exercises: Exercise[];
}
