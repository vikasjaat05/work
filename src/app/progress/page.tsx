'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { GlassCard, Badge } from '@/components/UI';
import {
    TrendingUp,
    Weight,
    Target
} from 'lucide-react';
import { motion } from 'framer-motion';
import { format, subDays, isSameDay } from 'date-fns';
import { cn } from '@/lib/utils';
import dynamic from 'next/dynamic';

// Dynamic imports for heavy charts
const PerformanceChart = dynamic(() => import('@/components/Charts').then(mod => mod.PerformanceChart), {
    ssr: false,
    loading: () => <div className="h-full w-full bg-white/5 animate-pulse rounded-2xl" />
});
const WeightChart = dynamic(() => import('@/components/Charts').then(mod => mod.WeightChart), {
    ssr: false,
    loading: () => <div className="h-full w-full bg-white/5 animate-pulse rounded-2xl" />
});
const BalanceChart = dynamic(() => import('@/components/Charts').then(mod => mod.BalanceChart), {
    ssr: false,
    loading: () => <div className="h-full w-full bg-white/5 animate-pulse rounded-2xl" />
});

export default function Progress() {
    const { logs, user } = useApp();

    // Process logs for charts
    const last7Days = React.useMemo(() => Array.from({ length: 7 }).map((_, i) => {
        const date = subDays(new Date(), 6 - i);
        const dayName = format(date, 'EEE');
        const logsOnDay = logs.filter(log => isSameDay(new Date(log.startTime), date));
        return {
            name: dayName,
            xp: logsOnDay.reduce((acc, curr) => acc + curr.xpGained, 0),
            volume: logsOnDay.reduce((acc, curr) => acc + curr.totalVolume, 0)
        };
    }), [logs]);

    const weightProgress = [
        { name: 'Week 1', weight: 72 },
        { name: 'Week 2', weight: 71.5 },
        { name: 'Week 3', weight: 71 },
        { name: 'Week 4', weight: 70.8 },
        { name: 'Week 5', weight: 70.4 },
        { name: 'Week 6', weight: 70 },
    ];

    return (
        <div className="space-y-8 pb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black font-outfit uppercase tracking-wider text-gradient">Performance Analytics</h1>
                    <p className="text-gray-500 font-medium">Tracking your transition to excellence</p>
                </div>

                <div className="flex gap-2">
                    <Badge variant="purple">Advanced Analytics</Badge>
                    <Badge variant="pink">Pro Plan</Badge>
                </div>
            </div>

            <section className="grid md:grid-cols-3 gap-6">
                <GlassCard className="p-6 md:col-span-2">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-lg font-black font-outfit uppercase tracking-widest text-gray-500 flex items-center gap-2">
                            <TrendingUp size={18} className="text-primary" /> XP GAIN TREND
                        </h3>
                        <div className="flex gap-4 text-[10px] font-bold uppercase text-gray-400">
                            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-primary" /> Activity</span>
                        </div>
                    </div>

                    <div className="h-[300px] w-full">
                        <PerformanceChart data={last7Days} />
                    </div>
                </GlassCard>

                <div className="space-y-6">
                    <GlassCard className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                                <Weight size={18} />
                            </div>
                            <h4 className="text-xs font-black uppercase tracking-widest text-gray-500">Weight Tracker</h4>
                        </div>
                        <p className="text-gray-400 text-xs font-medium">Current Goal: <span className="text-white font-bold">68.0 kg</span></p>
                        <div className="h-[120px] w-full mt-4">
                            <WeightChart data={weightProgress} />
                        </div>
                        <div className="flex justify-between items-end mt-4">
                            <div>
                                <h3 className="text-2xl font-black font-outfit">{user.stats.weight} KG</h3>
                                <p className="text-[10px] text-emerald-400 font-bold">-1.2 KG THIS MONTH</p>
                            </div>
                            <Badge variant="emerald">In Range</Badge>
                        </div>
                    </GlassCard>

                    <GlassCard className="p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 rounded-lg bg-pink-500/20 text-pink-400">
                                <Target size={18} />
                            </div>
                            <h4 className="text-xs font-black uppercase tracking-widest text-gray-500">Consistency</h4>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="relative w-20 h-20">
                                <svg className="w-full h-full" viewBox="0 0 36 36">
                                    <path className="text-white/5 stroke-current" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                    <path className="text-pink-500 stroke-current" strokeDasharray="85, 100" strokeWidth="3" strokeLinecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-sm font-black font-outfit">85%</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-lg font-black font-outfit italic">EXCELLENT</p>
                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">+5% from last week</p>
                            </div>
                        </div>
                    </GlassCard>
                </div>
            </section>

            <section className="grid lg:grid-cols-2 gap-8">
                <GlassCard className="p-8">
                    <h3 className="text-lg font-black font-outfit uppercase tracking-widest mb-8 text-gray-400">Achievements</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Morning Warrior', desc: '5 workouts before 8 AM', icon: '🌅', unlocked: true },
                            { label: 'Streak Master', desc: '7 days consistency', icon: '🔥', unlocked: true },
                            { label: 'Heavy Lifter', desc: '1000kg total volume', icon: '🏗️', unlocked: false },
                            { label: 'Hypertrophy King', desc: 'Logged 50 sessions', icon: '👑', unlocked: false },
                        ].map((ach, i) => (
                            <div key={i} className={cn(
                                "p-4 rounded-2xl border transition-all duration-300",
                                ach.unlocked
                                    ? "bg-white/5 border-white/10"
                                    : "bg-white/[0.02] border-white/5 grayscale opacity-40 blur-[0.5px]"
                            )}>
                                <span className="text-3xl block mb-3">{ach.icon}</span>
                                <h4 className="text-xs font-bold font-outfit">{ach.label}</h4>
                                <p className="text-[10px] text-gray-500 mt-1">{ach.desc}</p>
                                {ach.unlocked && <Badge variant="emerald" className="mt-3">UNLOCKED</Badge>}
                            </div>
                        ))}
                    </div>
                </GlassCard>

                <GlassCard className="p-8">
                    <h3 className="text-lg font-black font-outfit uppercase tracking-widest mb-8 text-gray-400">Training Balance</h3>
                    <div className="h-[300px] w-full">
                        <BalanceChart data={[
                            { name: 'Chest', value: 30 },
                            { name: 'Back', value: 25 },
                            { name: 'Legs', value: 45 },
                            { name: 'Arms', value: 15 },
                            { name: 'Core', value: 20 },
                        ]} />
                    </div>
                </GlassCard>
            </section>
        </div>
    );
}
