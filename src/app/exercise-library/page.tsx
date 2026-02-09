'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { GlassCard, Badge, Button } from '@/components/UI';
import { Search, Info, ChevronRight, Play, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MuscleGroup, Exercise } from '@/lib/types';
import { cn } from '@/lib/utils';

const CATEGORIES: (MuscleGroup | 'All')[] = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];

export default function ExerciseLibrary() {
    const { exercises } = useApp();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState<MuscleGroup | 'All'>('All');
    const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

    const filtered = exercises.filter(ex => {
        const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase()) ||
            ex.muscleGroup.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === 'All' || ex.muscleGroup === category;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-6 md:space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black font-outfit uppercase tracking-wider text-gradient">Exercise Library</h1>
                    <p className="text-gray-500 font-medium mt-1">Master {exercises.length} elite movements</p>
                </div>

                <div className="relative w-full lg:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
                    <input
                        type="text"
                        placeholder="Search movements..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 focus:border-primary outline-none transition-all placeholder:text-gray-700 font-medium text-white"
                    />
                </div>
            </div>

            <div className="flex gap-3 pb-4 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={cn(
                            "px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-300",
                            category === cat
                                ? "premium-gradient text-white shadow-xl glow-purple scale-105"
                                : "bg-white/5 text-gray-500 hover:text-white hover:bg-white/10"
                        )}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(ex => (
                    <div key={ex.id}>
                        <GlassCard
                            className="group cursor-pointer hover:bg-white/[0.04] border-white/5 hover:border-white/20 transition-all duration-300 h-full flex flex-col"
                            onClick={() => setSelectedExercise(ex)}
                        >
                            <div className="p-6 md:p-8 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-8">
                                    <div className="text-5xl md:text-6xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 drop-shadow-2xl">
                                        {ex.icon}
                                    </div>
                                    <Badge variant={ex.muscleGroup === 'Chest' ? 'purple' : 'pink'}>{ex.muscleGroup}</Badge>
                                </div>

                                <h3 className="text-xl md:text-2xl font-black font-outfit leading-tight group-hover:text-primary transition-colors text-white">{ex.name}</h3>
                                <p className="text-[10px] text-gray-600 mt-2 uppercase font-black tracking-[0.2em]">{ex.category}</p>

                                <div className="mt-8 flex items-center justify-between pt-6 border-t border-white/5">
                                    <div className="flex gap-3">
                                        <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-primary group-hover:bg-primary/10 transition-all">
                                            <Play size={16} fill="currentColor" />
                                        </div>
                                        <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-white group-hover:bg-white/10 transition-all">
                                            <Info size={16} />
                                        </div>
                                    </div>
                                    <ChevronRight size={24} className="text-gray-800 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                                </div>
                            </div>
                        </GlassCard>
                    </div>
                ))}
            </div>

            {/* Details Modal */}
            <AnimatePresence>
                {selectedExercise && (
                    <div className="fixed inset-0 z-[101] flex items-center justify-center p-0 md:p-6 overflow-y-auto">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/95 backdrop-blur-xl"
                            onClick={() => setSelectedExercise(null)}
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.98, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.98, y: 30 }}
                            className="relative w-full max-w-4xl min-h-full md:min-h-0 bg-[#030303] md:border md:border-white/10 md:rounded-[48px] overflow-hidden shadow-2xl"
                        >
                            <div className="p-8 md:p-12 space-y-10">
                                <div className="flex justify-between items-start">
                                    <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-10">
                                        <div className="text-8xl drop-shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                                            {selectedExercise.icon}
                                        </div>
                                        <div>
                                            <Badge className="px-4 py-1.5 text-xs">{selectedExercise.muscleGroup}</Badge>
                                            <h2 className="text-4xl md:text-6xl font-black font-outfit mt-4 leading-none tracking-tighter uppercase text-white">{selectedExercise.name}</h2>
                                        </div>
                                    </div>
                                    <button onClick={() => setSelectedExercise(null)} className="p-4 bg-white/5 rounded-full text-gray-500 hover:text-white transition-all">
                                        <X size={24} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="space-y-6">
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Technical Execution</h4>
                                        <ol className="space-y-6">
                                            {selectedExercise.instructions.map((inst, i) => (
                                                <li key={i} className="flex gap-5 group">
                                                    <span className="flex-none w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-xs text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                                        {i + 1}
                                                    </span>
                                                    <p className="text-gray-300 text-sm leading-relaxed font-medium pt-1">{inst}</p>
                                                </li>
                                            ))}
                                        </ol>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="space-y-6">
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-pink-500">Pro Optimization</h4>
                                            <ul className="space-y-5">
                                                {selectedExercise.tips.map((tip, i) => (
                                                    <li key={i} className="flex gap-5 items-start">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-pink-500 mt-2 shadow-[0_0_8px_rgba(236,72,153,0.5)]" />
                                                        <p className="text-gray-400 text-sm italic font-medium">{tip}</p>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="p-8 rounded-[32px] bg-emerald-500/5 border border-emerald-500/10 shadow-inner">
                                            <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-4 font-outfit">Main Objective</h4>
                                            <p className="text-sm text-gray-400 leading-relaxed font-medium">This movement triggers high metabolic stress in the <span className="text-white font-bold">{selectedExercise.muscleGroup}</span>, making it ideal for muscle hypertrophy and neuromuscular power.</p>
                                        </div>
                                    </div>
                                </div>

                                <Button className="w-full py-6 text-xl tracking-[0.1em] font-black italic shadow-2xl glow-purple" onClick={() => setSelectedExercise(null)}>
                                    CONFIRM UNDERSTANDING
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
