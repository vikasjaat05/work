'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppState, WorkoutRoutine, WorkoutLog, UserProfile, Exercise } from '../lib/types';
import { storage, calculateXP, getNextLevelXP, INITIAL_STATE } from '../lib/storage';

interface AppContextType extends AppState {
    addRoutine: (routine: WorkoutRoutine) => void;
    deleteRoutine: (id: string) => void;
    addLog: (log: WorkoutLog) => void;
    updateUser: (user: Partial<UserProfile>) => void;
    isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    // Initialize with a default state to avoid "null" during SSR/initial load
    const [state, setState] = useState<AppState>(INITIAL_STATE);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loaded = storage.load();
        setState(loaded);
        setIsLoading(false);
    }, []);

    useEffect(() => {
        // Only save if we are not in the initial loading state to avoid overwriting with defaults
        if (!isLoading) {
            storage.save(state);
        }
    }, [state, isLoading]);

    const addRoutine = React.useCallback((routine: WorkoutRoutine) => {
        setState(prev => ({
            ...prev,
            routines: [...prev.routines, routine]
        }));
    }, []);

    const deleteRoutine = React.useCallback((id: string) => {
        setState(prev => ({
            ...prev,
            routines: prev.routines.filter(r => r.id !== id)
        }));
    }, []);

    const addLog = React.useCallback((log: WorkoutLog) => {
        setState(prev => {
            const xpGained = calculateXP(log);
            let newXP = prev.user.xp + xpGained;
            let newLevel = prev.user.level;

            while (newXP >= getNextLevelXP(newLevel)) {
                newXP -= getNextLevelXP(newLevel);
                newLevel++;
            }

            const today = new Date().toDateString();
            const lastDate = prev.user.lastWorkoutDate ? new Date(prev.user.lastWorkoutDate).toDateString() : null;
            let newStreak = prev.user.streak;

            if (lastDate !== today) {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                if (lastDate === yesterday.toDateString()) {
                    newStreak++;
                } else {
                    newStreak = 1;
                }
            }

            return {
                ...prev,
                logs: [log, ...prev.logs],
                user: {
                    ...prev.user,
                    xp: newXP,
                    level: newLevel,
                    streak: newStreak,
                    lastWorkoutDate: Date.now()
                }
            };
        });
    }, []);

    const updateUser = React.useCallback((data: Partial<UserProfile>) => {
        setState(prev => ({
            ...prev,
            user: { ...prev.user, ...data }
        }));
    }, []);

    const contextValue = React.useMemo(() => ({
        ...state,
        addRoutine,
        deleteRoutine,
        addLog,
        updateUser,
        isLoading
    }), [state, addRoutine, deleteRoutine, addLog, updateUser, isLoading]);

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
