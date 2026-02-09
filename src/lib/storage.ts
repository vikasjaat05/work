import { Exercise, WorkoutRoutine, WorkoutLog, UserProfile, AppState } from './types';

const STORAGE_KEY = 'fitflow_data';

export const DEFAULT_EXERCISES: Exercise[] = [
    {
        id: 'ex-1',
        name: 'Bench Press',
        category: 'Strength',
        muscleGroup: 'Chest',
        instructions: ['Lie on bench', 'Lower bar to chest', 'Push back up'],
        tips: ['Keep feet flat', 'Grip wider than shoulders'],
        icon: '💪'
    },
    {
        id: 'ex-2',
        name: 'Squat',
        category: 'Strength',
        muscleGroup: 'Legs',
        instructions: ['Bar on shoulders', 'Hinge hips', 'Explode up'],
        tips: ['Heels down', 'Chest up'],
        icon: '🏋️'
    },
    {
        id: 'ex-3',
        name: 'Deadlift',
        category: 'Strength',
        muscleGroup: 'Back',
        instructions: ['Bar over mid-foot', 'Flat back', 'Pull to hips'],
        tips: ['Drive through legs', 'Don\'t round back'],
        icon: '🔥'
    },
    {
        id: 'ex-4',
        name: 'Pull Up',
        category: 'Bodyweight',
        muscleGroup: 'Back',
        instructions: ['Hang from bar', 'Pull chin over bar'],
        tips: ['Engage lats'],
        icon: '🦇'
    },
    {
        id: 'ex-5',
        name: 'Shoulder Press',
        category: 'Strength',
        muscleGroup: 'Shoulders',
        instructions: ['Sit or stand', 'Push weight overhead'],
        tips: ['Core tight'],
        icon: '⚡'
    }
];

export const INITIAL_STATE: AppState = {
    user: {
        name: 'Athlete',
        level: 1,
        xp: 0,
        streak: 0,
        stats: { weight: 70, height: 175 },
        joinDate: Date.now()
    },
    routines: [
        {
            id: 'routine-1',
            name: 'Full Body Foundational',
            description: 'A great starter routine for building base strength.',
            exercises: [
                { exerciseId: 'ex-1', sets: 3, reps: '10', rest: 90 },
                { exerciseId: 'ex-2', sets: 3, reps: '10', rest: 120 },
                { exerciseId: 'ex-4', sets: 3, reps: 'Max', rest: 60 }
            ],
            createdAt: Date.now()
        }
    ],
    logs: [],
    exercises: DEFAULT_EXERCISES
};

export const storage = {
    save: (data: AppState) => {
        if (typeof window === 'undefined') return;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    },

    load: (): AppState => {
        if (typeof window === 'undefined') return INITIAL_STATE;
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return INITIAL_STATE;
        try {
            return JSON.parse(saved);
        } catch (e) {
            console.error('Failed to load state', e);
            return INITIAL_STATE;
        }
    },

    clear: () => {
        if (typeof window === 'undefined') return;
        localStorage.removeItem(STORAGE_KEY);
    }
};

export const calculateXP = (log: WorkoutLog): number => {
    let xp = 50; // Base completion XP
    xp += log.exercises.length * 10;
    xp += Math.floor(log.totalVolume / 100);
    return xp;
};

export const getNextLevelXP = (level: number) => {
    return Math.floor(1000 * Math.pow(1.5, level - 1));
};
