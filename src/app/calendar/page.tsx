'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { GlassCard, Badge, Button } from '@/components/UI';
import {
    ChevronLeft,
    ChevronRight,
    Dumbbell,
    Clock,
    MapPin,
    Calendar as CalendarIcon
} from 'lucide-react';
import {
    format,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    addMonths,
    subMonths
} from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function Calendar() {
    const { logs, routines } = useApp();
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const days = eachDayOfInterval({
        start: startDate,
        end: endDate,
    });

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const dayLogs = logs.filter(log => isSameDay(new Date(log.startTime), selectedDate));

    return (
        <div className="grid lg:grid-cols-3 gap-8 pb-10">
            <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-black font-outfit uppercase tracking-wider text-gradient">Training Calendar</h1>
                        <p className="text-gray-500 font-medium">History: {logs.length} sessions recorded</p>
                    </div>

                    <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl">
                        <button onClick={prevMonth} className="p-2 hover:bg-white/5 rounded-xl transition-colors"><ChevronLeft size={20} /></button>
                        <h2 className="text-sm font-black font-outfit uppercase tracking-widest min-w-[120px] text-center">{format(currentMonth, 'MMMM yyyy')}</h2>
                        <button onClick={nextMonth} className="p-2 hover:bg-white/5 rounded-xl transition-colors"><ChevronRight size={20} /></button>
                    </div>
                </div>

                <GlassCard className="p-4">
                    <div className="grid grid-cols-7 mb-4">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                            <div key={d} className="text-center text-[10px] font-black font-outfit text-gray-600 uppercase tracking-widest py-2">
                                {d}
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                        {days.map((day, i) => {
                            const hasLogs = logs.some(log => isSameDay(new Date(log.startTime), day));
                            const isSelected = isSameDay(day, selectedDate);
                            const isCurrentMonth = isSameMonth(day, monthStart);

                            return (
                                <button
                                    key={i}
                                    onClick={() => setSelectedDate(day)}
                                    className={cn(
                                        "aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all duration-300",
                                        !isCurrentMonth && "opacity-20",
                                        isSelected ? "bg-primary text-white scale-105 shadow-lg glow-purple z-10" : "hover:bg-white/10",
                                        hasLogs && !isSelected && "bg-white/5"
                                    )}
                                >
                                    <span className="text-sm font-bold font-outfit">{format(day, 'd')}</span>
                                    {hasLogs && (
                                        <div className={cn(
                                            "w-1 h-1 rounded-full absolute bottom-2",
                                            isSelected ? "bg-white" : "bg-primary"
                                        )} />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </GlassCard>
            </div>

            <div className="space-y-6">
                <h3 className="text-xl font-black font-outfit uppercase tracking-wider">Session Details</h3>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedDate.toISOString()}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-sm font-bold text-gray-400">{format(selectedDate, 'EEEE, MMM do')}</h4>
                            {dayLogs.length > 0 && <Badge variant="emerald">{dayLogs.length} Completed</Badge>}
                        </div>

                        {dayLogs.length === 0 ? (
                            <div className="text-center py-20 px-6 border-2 border-dashed border-white/5 rounded-3xl">
                                <CalendarIcon className="mx-auto text-gray-800 mb-4" size={48} />
                                <p className="text-xs font-bold text-gray-600 uppercase tracking-widest">No activity recorded for this day</p>
                                <Button variant="secondary" size="sm" className="mt-6">Add Log</Button>
                            </div>
                        ) : (
                            dayLogs.map((log, i) => (
                                <GlassCard key={i} className="p-6 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-lg font-black font-outfit">{log.routineName}</h3>
                                            <div className="flex items-center gap-3 text-[10px] font-bold text-gray-500 uppercase mt-1">
                                                <span className="flex items-center gap-1"><Clock size={10} /> {format(log.startTime, 'h:mm a')}</span>
                                                <span className="flex items-center gap-1 text-emerald-400"><Dumbbell size={10} /> {Math.floor((log.endTime - log.startTime) / 60000)} MINS</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-white/5 space-y-3">
                                        {log.exercises.map((ex, j) => (
                                            <div key={j} className="flex justify-between items-center">
                                                <span className="text-xs text-gray-300 font-medium">{routines.find(r => r.id === log.routineId)?.exercises.find(re => re.exerciseId === ex.exerciseId)?.exerciseId || 'Exercise'}</span>
                                                <div className="flex gap-1">
                                                    {ex.sets.map((s, k) => (
                                                        <div key={k} className={cn(
                                                            "w-2 h-2 rounded-full",
                                                            s.completed ? "bg-primary shadow-[0_0_5px_rgba(147,51,234,0.5)]" : "bg-white/10"
                                                        )} />
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex justify-between items-center pt-2">
                                        <p className="text-xl font-black font-outfit text-gradient">+{log.xpGained} XP</p>
                                        <Button variant="ghost" size="sm">Details</Button>
                                    </div>
                                </GlassCard>
                            ))
                        )}

                        <GlassCard className="p-6 bg-primary/5 hover:bg-primary/10 transition-colors border-primary/20 cursor-pointer">
                            <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-2">Upcoming</h4>
                            <p className="text-sm font-bold">Planned Session: Push Day (v2)</p>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase mt-2">
                                <CalendarIcon size={10} /> Tomorrow, 9:00 AM
                            </div>
                        </GlassCard>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
