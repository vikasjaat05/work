'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useApp } from '@/context/AppContext';
import { GlassCard, Button, Badge } from '@/components/UI';
import {
    CheckCircle2,
    ChevronRight,
    ChevronLeft,
    Timer,
    LogOut,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { WorkoutLog } from '@/lib/types';
import { cn } from '@/lib/utils';

function FocusModeContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { routines, exercises, addLog } = useApp();

    const routineId = searchParams.get('id') || routines[0]?.id;
    const routine = routines.find(r => r.id === routineId) || routines[0];

    const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
    const [completedSets, setCompletedSets] = useState<Record<string, boolean[]>>({});
    const [startTime] = useState(Date.now());
    const [timer, setTimer] = useState(0);
    const [isResting, setIsResting] = useState(false);
    const [restRemaining, setRestRemaining] = useState(0);

    const currentExercise = routine?.exercises[currentExerciseIndex];
    const exerciseDetails = exercises.find(e => e.id === currentExercise?.exerciseId);

    // Timer logic
    useEffect(() => {
        const interval = setInterval(() => {
            setTimer(prev => prev + 1);
            if (isResting && restRemaining > 0) {
                setRestRemaining(prev => prev - 1);
            } else if (isResting && restRemaining === 0) {
                setIsResting(false);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [isResting, restRemaining]);

    if (!routine) return <div className="p-20 text-center">Routine not found</div>;

    const handleSetToggle = (setIndex: number) => {
        const key = `${currentExercise.exerciseId}-${currentExerciseIndex}`;
        const sets = completedSets[key] || new Array(currentExercise.sets).fill(false);
        const newSets = [...sets];
        newSets[setIndex] = !newSets[setIndex];

        setCompletedSets({
            ...completedSets,
            [key]: newSets
        });

        if (newSets[setIndex]) {
            // Trigger rest timer
            setIsResting(true);
            setRestRemaining(currentExercise.rest);
        }
    };

    const handleFinish = () => {
        const log: WorkoutLog = {
            id: Math.random().toString(36).substr(2, 9),
            routineId: routine.id,
            routineName: routine.name,
            startTime,
            endTime: Date.now(),
            exercises: Object.entries(completedSets).map(([key, sets]) => {
                const [exerciseId] = key.split('-');
                return {
                    exerciseId,
                    sets: sets.map(c => ({
                        reps: parseInt(routine.exercises.find(e => e.exerciseId === exerciseId)?.reps || '0'),
                        weight: routine.exercises.find(e => e.exerciseId === exerciseId)?.weight || 0,
                        completed: c,
                        timestamp: Date.now()
                    }))
                };
            }),
            totalVolume: 0, // Simplified for demo
            caloriesBurned: Math.floor(timer / 10), // Mock calculation
            xpGained: 0 // Will be calculated by context
        };

        addLog(log);
        router.push('/dashboard');
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" onClick={() => router.back()}>
                        <LogOut size={18} />
                    </Button>
                    <div>
                        <h1 className="text-xl font-black font-outfit uppercase tracking-wider">{routine.name}</h1>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1">
                            <Timer size={12} /> {formatTime(timer)} ELAPSED
                        </p>
                    </div>
                </div>

                <div className="text-right">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">PROGRESS</p>
                    <div className="flex gap-1 mt-1">
                        {routine.exercises.map((_, i) => (
                            <div
                                key={i}
                                className={cn(
                                    "h-1 w-6 rounded-full transition-all duration-500",
                                    i === currentExerciseIndex ? "premium-gradient w-10 shadow-[0_0_10px_rgba(168,85,247,0.4)]" : i < currentExerciseIndex ? "bg-white/40" : "bg-white/10"
                                )}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentExerciseIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                >
                    {/* Main Card */}
                    <GlassCard className="p-6 md:p-10 relative overflow-hidden min-h-[500px] flex flex-col md:flex-row gap-10">
                        {isResting && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="absolute inset-0 bg-black/90 backdrop-blur-xl z-[20] flex flex-col items-center justify-center p-8 text-center"
                            >
                                <Badge variant="pink" className="animate-pulse">Active Recovery</Badge>
                                <motion.h2
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: 1 }}
                                    className="text-8xl md:text-9xl font-black font-outfit mt-6 text-gradient italic"
                                >
                                    {formatTime(restRemaining)}
                                </motion.h2>
                                <p className="text-gray-500 font-bold uppercase tracking-[0.2em] mt-6">Next: Preparing for next set</p>
                                <Button className="mt-12 scale-110 font-black italic px-10" variant="secondary" onClick={() => setIsResting(false)}>FAST FORWARD</Button>
                            </motion.div>
                        )}

                        <div className="flex-1 space-y-8">
                            <div className="flex items-center gap-5">
                                <span className="text-6xl drop-shadow-2xl">{exerciseDetails?.icon}</span>
                                <div>
                                    <Badge variant="purple">{exerciseDetails?.muscleGroup}</Badge>
                                    <h2 className="text-3xl md:text-5xl font-black font-outfit mt-2 leading-tight uppercase italic">{exerciseDetails?.name}</h2>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-6 bg-white/[0.03] rounded-3xl border border-white/5 shadow-inner">
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Target Reps</p>
                                    <p className="text-3xl font-black font-outfit text-white mt-1 italic">{currentExercise?.reps}</p>
                                </div>
                                <div className="p-6 bg-white/[0.03] rounded-3xl border border-white/5 shadow-inner">
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Rest Load</p>
                                    <p className="text-3xl font-black font-outfit text-white mt-1 italic">{currentExercise?.rest}s</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Set Completion Track</p>
                                <div className="grid grid-cols-4 sm:grid-cols-5 gap-4">
                                    {currentExercise && Array.from({ length: currentExercise.sets }).map((_, i) => {
                                        const isDone = completedSets[`${currentExercise.exerciseId}-${currentExerciseIndex}`]?.[i];
                                        return (
                                            <button
                                                key={i}
                                                onClick={() => handleSetToggle(i)}
                                                className={cn(
                                                    "aspect-square rounded-[24px] flex items-center justify-center border transition-all duration-500 relative group overflow-hidden",
                                                    isDone
                                                        ? "bg-emerald-500 border-none shadow-[0_10px_20px_rgba(16,185,129,0.3)] text-white"
                                                        : "bg-white/5 border-white/10 text-gray-600 hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                                                )}
                                            >
                                                {isDone ? <CheckCircle2 size={32} /> : <span className="text-2xl font-black font-outfit">{i + 1}</span>}
                                                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="w-full md:w-80 space-y-8 bg-white/[0.02] -m-6 md:-m-10 p-6 md:p-10 border-l border-white/5">
                            <h3 className="text-[10px] font-black font-outfit uppercase tracking-[0.3em] text-primary">Technical Keys</h3>
                            <div className="space-y-6">
                                {exerciseDetails?.instructions.map((inst, i) => (
                                    <div key={i} className="flex gap-4 group">
                                        <span className="flex-none font-black text-gray-700 group-hover:text-primary transition-colors text-xs">{i + 1}.</span>
                                        <p className="text-gray-400 text-sm leading-relaxed font-medium">{inst}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="p-6 rounded-[24px] bg-primary/5 border border-primary/10 shadow-lg">
                                <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2 font-outfit italic">Hypertrophy Tip</h4>
                                <p className="text-sm italic text-primary/70 leading-relaxed">"{exerciseDetails?.tips[0]}"</p>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Controls */}
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <Button
                            variant="secondary"
                            className="w-full sm:w-auto sm:px-10 py-5 font-black italic tracking-widest text-[10px]"
                            disabled={currentExerciseIndex === 0}
                            onClick={() => setCurrentExerciseIndex(prev => prev - 1)}
                        >
                            <ChevronLeft size={20} /> PREV MOVEMENT
                        </Button>

                        {currentExerciseIndex === routine.exercises.length - 1 ? (
                            <Button className="w-full sm:flex-1 py-5 glow-purple shadow-2xl font-black italic text-lg" onClick={handleFinish}>
                                FINISH SESSION <CheckCircle2 size={24} />
                            </Button>
                        ) : (
                            <Button
                                className="w-full sm:flex-1 py-5 font-black italic text-lg shadow-xl"
                                onClick={() => setCurrentExerciseIndex(prev => prev + 1)}
                            >
                                NEXT MOVEMENT <ChevronRight size={20} />
                            </Button>
                        )}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

export default function FocusMode() {
    return (
        <Suspense fallback={<div className="p-20 text-center animate-pulse font-black font-outfit uppercase tracking-widest text-gray-700">Loading Session Engine...</div>}>
            <FocusModeContent />
        </Suspense>
    );
}
