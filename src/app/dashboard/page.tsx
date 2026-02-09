'use client';

import React, { useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { GlassCard, Button, Badge } from '@/components/UI';
import {
    Flame,
    Trophy,
    Clock,
    ChevronRight,
    Activity,
    TrendingUp,
    Zap,
    Target,
    BarChart2
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { format } from 'date-fns';
import { getNextLevelXP } from '@/lib/storage';
import { cn } from '@/lib/utils';
import { WorkoutRoutine } from '@/lib/types';

export default function Dashboard() {
    const { user, logs, routines } = useApp();

    const todayRoutine = useMemo(() => routines[0] || {
        name: 'No Routines',
        description: 'Create a movement plan to begin.',
        id: 'none',
        exercises: [],
        createdAt: 0
    } as WorkoutRoutine, [routines]);

    const nextXP = useMemo(() => getNextLevelXP(user.level), [user.level]);
    const xpProgress = useMemo(() => (user.xp / nextXP) * 100, [user.xp, nextXP]);

    const weeklyStats = useMemo(() => [
        { day: 'M', value: 45 },
        { day: 'T', value: 30 },
        { day: 'W', value: 60 },
        { day: 'T', value: 20 },
        { day: 'F', value: 50 },
        { day: 'S', value: 80 },
        { day: 'S', value: 40 },
    ], []);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.03 }
        }
    };

    const itemVariant = {
        hidden: { opacity: 0, y: 8 },
        show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-10 md:space-y-16"
        >
            {/* Real App Header */}
            <section className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <motion.div variants={itemVariant} className="space-y-2">
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] ml-1">Daily Status</p>
                    <h1 className="text-4xl md:text-6xl font-black font-outfit leading-[0.95] tracking-tighter">
                        WELCOME BACK,<br />
                        <span className="text-gradient uppercase">{user.name}</span>
                    </h1>
                </motion.div>

                <motion.div variants={itemVariant} className="w-full md:max-w-md">
                    <GlassCard className="p-6 md:p-8 bg-white/[0.015] border-white/[0.05] relative overflow-hidden group">
                        <div className="absolute -top-10 -right-10 w-32 h-32 premium-gradient opacity-10 blur-[60px] group-hover:opacity-20 transition-opacity" />
                        <div className="flex justify-between items-end mb-4">
                            <div className="flex items-center gap-2">
                                <Zap size={14} className="text-primary fill-primary" />
                                <span className="text-[11px] font-black text-white uppercase tracking-[0.2em]">Rank {user.level}</span>
                            </div>
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{Math.floor(user.xp)} / {nextXP} XP</span>
                        </div>
                        <div className="w-full bg-white/[0.03] h-2.5 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${xpProgress}%` }}
                                className="premium-gradient h-full shadow-[0_0_20px_var(--primary-glow)]"
                            />
                        </div>
                    </GlassCard>
                </motion.div>
            </section>

            {/* High-Contrast Vital Stats */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                    { label: 'Workouts', value: user.streak, sub: 'Days Streak', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10' },
                    { label: 'Intensity', value: 'High', sub: 'Target Hit', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
                    { label: 'Efficiency', value: '92%', sub: 'Last Session', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                    { label: 'Total XP', value: Math.floor(user.xp), sub: 'Career Total', icon: Trophy, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                ].map((stat, i) => (
                    <motion.div key={i} variants={itemVariant}>
                        <GlassCard className="p-6 md:p-8 hover:bg-white/[0.02] border-white/[0.03] group relative overflow-hidden h-full flex flex-col justify-between">
                            <div className={cn("inline-flex p-3 rounded-2xl mb-8 transition-colors", stat.bg, stat.color)}>
                                <stat.icon size={22} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.25em] mb-1">{stat.label}</p>
                                <h3 className="text-3xl md:text-5xl font-black font-outfit tracking-tighter text-white">{stat.value}</h3>
                                <p className="text-[9px] text-gray-600 font-bold mt-2 uppercase tracking-widest">{stat.sub}</p>
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
                {/* Visual Performance Chart */}
                <motion.section variants={itemVariant} className="lg:col-span-8 space-y-8">
                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <h2 className="text-xl font-black font-outfit uppercase tracking-[0.2em] text-white italic">Activity Pulse</h2>
                            <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.1em]">Minutes per day</p>
                        </div>
                        <Link href="/progress" className="text-[10px] font-black uppercase tracking-[0.3em] text-primary hover:text-white transition-all bg-primary/10 px-4 py-2 rounded-full border border-primary/20">Full Reports</Link>
                    </div>

                    <GlassCard className="p-8 md:p-12 h-[340px] flex items-end justify-between gap-4 md:gap-8 bg-white/[0.01] border-white/[0.04]">
                        {weeklyStats.map((s, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-6 h-full justify-end group cursor-pointer">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${s.value}%` }}
                                    className="w-full max-w-[40px] premium-gradient rounded-full relative group-hover:scale-x-110 transition-transform duration-500"
                                >
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-black px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-2xl pulse">
                                        {s.value}m
                                    </div>
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-white/10 blur-md translate-y-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                </motion.div>
                                <span className="text-[10px] font-black text-gray-600 group-hover:text-primary transition-colors tracking-tighter">{s.day}</span>
                            </div>
                        ))}
                    </GlassCard>

                    <div className="space-y-6 pt-6">
                        <h2 className="text-xl font-black font-outfit uppercase tracking-[0.2em] text-white italic">Session Logs</h2>
                        <div className="grid grid-cols-1 gap-4">
                            {logs.length === 0 ? (
                                <GlassCard className="p-20 text-center border-dashed bg-transparent border-white/[0.03]">
                                    <Activity className="mx-auto text-white/5 mb-6 animate-pulse" size={48} />
                                    <p className="text-gray-600 font-black uppercase tracking-[0.3em] text-[10px]">Transmission Pending...</p>
                                </GlassCard>
                            ) : (
                                logs.slice(0, 3).map((log, i) => (
                                    <GlassCard key={i} className="p-6 md:p-8 flex items-center justify-between hover:bg-white/[0.015] transition-all cursor-pointer group border-white/[0.04] active:scale-[0.995]">
                                        <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 rounded-3xl soft-glass border border-white/[0.06] flex items-center justify-center font-black text-2xl text-primary shadow-inner">
                                                {log.routineName[0]}
                                            </div>
                                            <div>
                                                <h4 className="font-black text-xl md:text-2xl tracking-tighter text-white group-hover:text-primary transition-colors">{log.routineName}</h4>
                                                <p className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em] mt-2 flex items-center gap-2">
                                                    <Clock size={12} className="text-gray-700" />
                                                    {format(log.startTime, 'MMM d, h:mm a')}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-black text-emerald-400 text-2xl tracking-tighter">+{log.xpGained} XP</p>
                                            <Badge variant="slate" className="mt-2 text-[8px] opacity-60">{Math.floor((log.endTime - log.startTime) / 60000)} MIN</Badge>
                                        </div>
                                    </GlassCard>
                                ))
                            )}
                        </div>
                    </div>
                </motion.section>

                {/* Tactical Sidebar */}
                <motion.section variants={itemVariant} className="lg:col-span-4 space-y-8">
                    <h2 className="text-xl font-black font-outfit uppercase tracking-[0.2em] text-white italic">Primary Target</h2>

                    <GlassCard className="p-0 border-none relative overflow-hidden group shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 premium-gradient opacity-10 blur-[80px] rounded-full group-hover:opacity-20 transition-opacity" />

                        <div className="relative p-10 space-y-10">
                            <div className="flex justify-between items-start">
                                <Badge variant="pink" className="shadow-lg">Elite Suggestion</Badge>
                                <Target size={24} className="text-white/20 group-hover:text-primary transition-colors" />
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-4xl md:text-5xl font-black font-outfit leading-[0.9] italic uppercase tracking-tighter text-white drop-shadow-sm">{todayRoutine.name}</h3>
                                <p className="text-gray-400 text-sm font-medium line-clamp-3 leading-relaxed opacity-80">{todayRoutine.description}</p>
                            </div>

                            <div className="flex flex-wrap items-center gap-6 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                                <span className="flex items-center gap-3"><Clock size={18} className="text-primary" /> 45 MIN</span>
                                <span className="flex items-center gap-3"><Activity size={18} className="text-secondary" /> INTENSE</span>
                            </div>

                            <Link href={todayRoutine.id === 'none' ? '/workout-builder' : `/focus?id=${todayRoutine.id}`} className="block">
                                <Button className="w-full py-6 text-xl shadow-2xl italic group-hover:scale-[1.02]" variant="premium">
                                    {todayRoutine.id === 'none' ? 'INITIATE PLAN' : 'ACTIVATE TARGET'}
                                    <ChevronRight size={26} className="ml-1 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </div>
                    </GlassCard>

                    <GlassCard className="p-10 space-y-10 bg-white/[0.01] border-white/[0.04]">
                        <div className="flex items-center gap-3">
                            <BarChart2 size={16} className="text-primary" />
                            <h3 className="text-xs font-black font-outfit uppercase tracking-[0.3em] text-white">Global Standing</h3>
                        </div>

                        <div className="space-y-10">
                            {[
                                { label: 'Muscle Hypertrophy', progress: 80, icon: Trophy, color: 'text-yellow-500' },
                                { label: 'Metabolic Efficiency', progress: 40, icon: Zap, color: 'text-orange-500' },
                                { label: 'Neuromuscular Power', progress: 65, icon: Target, color: 'text-blue-500' },
                            ].map((m, i) => (
                                <div key={i} className="space-y-4 group">
                                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.25em]">
                                        <span className="text-gray-500 group-hover:text-white transition-colors">{m.label}</span>
                                        <span className="text-white/40 group-hover:text-white transition-colors">{m.progress}%</span>
                                    </div>
                                    <div className="w-full bg-white/[0.03] h-2 rounded-full overflow-hidden p-0.5">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${m.progress}%` }}
                                            className="bg-white/40 h-full rounded-full group-hover:bg-primary/60 transition-colors"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </GlassCard>
                </motion.section>
            </div>
        </motion.div>
    );
}
