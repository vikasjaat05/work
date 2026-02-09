'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { GlassCard, Button, Badge } from '@/components/UI';
import {
    Plus,
    Trash2,
    Dumbbell,
    ChevronRight,
    GripVertical,
    Search,
    X,
    Edit2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorkoutRoutine, WorkoutExercise, Exercise } from '@/lib/types';

export default function WorkoutBuilder() {
    const { routines, exercises, addRoutine, deleteRoutine } = useApp();
    const [isCreating, setIsCreating] = useState(false);

    // Create State
    const [newRoutine, setNewRoutine] = useState<Partial<WorkoutRoutine>>({
        name: '',
        description: '',
        exercises: []
    });

    const [searchQuery, setSearchQuery] = useState('');
    const filteredExercises = exercises.filter(e =>
        e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.muscleGroup.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddExercise = (ex: Exercise) => {
        const workoutExercise: WorkoutExercise = {
            exerciseId: ex.id,
            sets: 3,
            reps: '10',
            rest: 60
        };
        setNewRoutine({
            ...newRoutine,
            exercises: [...(newRoutine.exercises || []), workoutExercise]
        });
    };

    const handleRemoveExercise = (index: number) => {
        setNewRoutine({
            ...newRoutine,
            exercises: newRoutine.exercises?.filter((_, i) => i !== index)
        });
    };

    const handleSave = () => {
        if (!newRoutine.name) return;

        addRoutine({
            id: Math.random().toString(36).substr(2, 9),
            name: newRoutine.name,
            description: newRoutine.description || '',
            exercises: newRoutine.exercises || [],
            createdAt: Date.now()
        });

        setIsCreating(false);
        setNewRoutine({ name: '', description: '', exercises: [] });
    };

    return (
        <div className="space-y-6 md:space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-foreground">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black font-outfit uppercase tracking-wider text-gradient">Workout Builder</h1>
                    <p className="text-gray-500 font-medium mt-1">Design your perfect training system</p>
                </div>
                <Button onClick={() => setIsCreating(true)} className="w-full sm:w-auto py-4 sm:py-3 shadow-xl glow-purple">
                    <Plus size={20} /> NEW ROUTINE
                </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {routines.map((r) => (
                    <div key={r.id}>
                        <GlassCard className="group relative h-full flex flex-col justify-between overflow-hidden border-white/5 hover:border-white/20 transition-all duration-300">
                            <div className="absolute top-0 right-0 p-4">
                                <button
                                    onClick={() => deleteRoutine(r.id)}
                                    className="p-2 text-gray-700 hover:text-red-500 transition-colors bg-black/20 rounded-lg backdrop-blur-md"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>

                            <div className="p-6 md:p-8 space-y-6">
                                <Badge variant="purple">{r.exercises.length} Exercises</Badge>

                                <div>
                                    <h3 className="text-xl md:text-2xl font-black font-outfit leading-tight group-hover:text-primary transition-colors text-white">{r.name}</h3>
                                    <p className="text-sm text-gray-500 truncate mt-2 font-medium">{r.description || 'No description provided'}</p>
                                </div>

                                <div className="pt-6 border-t border-white/5 space-y-3">
                                    {r.exercises.slice(0, 3).map((ex, i) => {
                                        const details = exercises.find(e => e.id === ex.exerciseId);
                                        return (
                                            <div key={i} className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-gray-400">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
                                                <span className="flex-1 truncate">{details?.name}</span>
                                                <span className="text-gray-700 font-bold">{ex.sets}x{ex.reps}</span>
                                            </div>
                                        );
                                    })}
                                    {r.exercises.length > 3 && (
                                        <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest pl-4">+{r.exercises.length - 3} more movements</p>
                                    )}
                                </div>

                                <Button variant="secondary" className="w-full mt-2 font-black uppercase tracking-widest text-[10px]">
                                    <Edit2 size={14} /> Edit Routine
                                </Button>
                            </div>
                        </GlassCard>
                    </div>
                ))}
            </div>

            {/* Creation Modal */}
            <AnimatePresence>
                {isCreating && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                            onClick={() => setIsCreating(false)}
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="relative w-full h-full md:h-[90vh] md:max-w-6xl bg-[#030303] md:border md:border-white/10 md:rounded-[40px] overflow-hidden shadow-2xl flex flex-col"
                        >
                            <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between z-20">
                                <h2 className="text-xl md:text-3xl font-black font-outfit text-gradient uppercase">Design Routine</h2>
                                <button onClick={() => setIsCreating(false)} className="p-3 bg-white/5 rounded-full text-gray-400 hover:text-white transition-all">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
                                {/* Left: Search Exercises */}
                                <div className="w-full md:w-1/2 p-4 md:p-8 border-b md:border-b-0 md:border-r border-white/5 overflow-y-auto bg-white/[0.01]">
                                    <div className="space-y-4 mb-8">
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Movement Selection</h4>
                                        <div className="relative">
                                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                                            <input
                                                type="text"
                                                placeholder="Search library..."
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 focus:border-primary outline-none transition-all placeholder:text-gray-700 font-medium"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-3">
                                        {filteredExercises.map(ex => (
                                            <button
                                                key={ex.id}
                                                onClick={() => handleAddExercise(ex)}
                                                className="w-full p-4 flex items-center justify-between glass-card hover:bg-white/5 border-white/5 group transition-all rounded-2xl"
                                            >
                                                <div className="flex items-center gap-5">
                                                    <span className="text-3xl">{ex.icon}</span>
                                                    <div className="text-left">
                                                        <h4 className="font-bold text-sm md:text-base text-white">{ex.name}</h4>
                                                        <p className="text-[10px] text-gray-600 uppercase font-black tracking-widest mt-0.5">{ex.muscleGroup}</p>
                                                    </div>
                                                </div>
                                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                                    <Plus size={20} />
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Right: Routine Builder */}
                                <div className="flex-1 p-6 md:p-8 overflow-y-auto space-y-8">
                                    <div className="space-y-4">
                                        <input
                                            type="text"
                                            placeholder="Routine Title (e.g., PUSH A)"
                                            className="w-full bg-transparent text-4xl md:text-5xl font-black font-outfit border-none focus:ring-0 outline-none placeholder:text-gray-800 text-gradient"
                                            value={newRoutine.name}
                                            onChange={(e) => setNewRoutine({ ...newRoutine, name: e.target.value })}
                                        />
                                        <textarea
                                            placeholder="What's the goal of this session?"
                                            className="w-full bg-transparent text-gray-400 font-medium text-lg border-none focus:ring-0 outline-none resize-none"
                                            rows={2}
                                            value={newRoutine.description}
                                            onChange={(e) => setNewRoutine({ ...newRoutine, description: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-4">
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Planned Movements</h4>
                                        {newRoutine.exercises?.length === 0 ? (
                                            <div className="p-16 text-center border-4 border-dashed border-white/5 rounded-[32px] bg-white/[0.02]">
                                                <Dumbbell size={48} className="mx-auto text-gray-800 mb-6" />
                                                <p className="text-gray-600 font-black uppercase tracking-widest text-xs">Start building your stack</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-3">
                                                {newRoutine.exercises?.map((ex, i) => {
                                                    const details = exercises.find(e => e.id === ex.exerciseId);
                                                    return (
                                                        <div
                                                            key={i}
                                                            className="p-5 bg-white/5 border border-white/10 rounded-3xl flex items-center gap-5 group"
                                                        >
                                                            <div className="cursor-grab text-gray-700 hover:text-white transition-colors">
                                                                <GripVertical size={24} />
                                                            </div>
                                                            <span className="text-3xl">{details?.icon}</span>
                                                            <div className="flex-1">
                                                                <h4 className="font-bold text-sm md:text-base text-white">{details?.name}</h4>
                                                                <div className="flex items-center gap-6 mt-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                                                    <div className="flex items-center gap-2">
                                                                        <input
                                                                            type="number"
                                                                            className="w-10 bg-black/40 border border-white/10 rounded-lg py-1 px-2 text-primary focus:ring-2 ring-primary/50 outline-none"
                                                                            value={ex.sets}
                                                                            onChange={(e) => {
                                                                                const newExs = [...(newRoutine.exercises || [])];
                                                                                newExs[i].sets = parseInt(e.target.value);
                                                                                setNewRoutine({ ...newRoutine, exercises: newExs });
                                                                            }}
                                                                        /> SETS
                                                                    </div>
                                                                    <div className="flex items-center gap-2">
                                                                        <input
                                                                            type="text"
                                                                            className="w-14 bg-black/40 border border-white/10 rounded-lg py-1 px-2 text-primary focus:ring-2 ring-primary/50 outline-none"
                                                                            value={ex.reps}
                                                                            onChange={(e) => {
                                                                                const newExs = [...(newRoutine.exercises || [])];
                                                                                newExs[i].reps = e.target.value;
                                                                                setNewRoutine({ ...newRoutine, exercises: newExs });
                                                                            }}
                                                                        /> REPS
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <button onClick={() => handleRemoveExercise(i)} className="p-3 text-gray-700 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all">
                                                                <X size={20} />
                                                            </button>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 border-t border-white/5 bg-black/50 sticky bottom-0 z-20 flex flex-col sm:flex-row justify-end gap-4">
                                <Button variant="ghost" onClick={() => setIsCreating(false)} className="w-full sm:w-auto font-black italic">DISCARD</Button>
                                <Button
                                    onClick={handleSave}
                                    disabled={!newRoutine.name || newRoutine.exercises?.length === 0}
                                    className="w-full sm:w-auto px-12 py-4 font-black tracking-widest shadow-2xl glow-purple"
                                >
                                    ACTIVATE ROUTINE
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
