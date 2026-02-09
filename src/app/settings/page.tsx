'use client';

import React, { useState } from 'react';
import { GlassCard, Button, Badge } from '@/components/UI';
import {
    Bell,
    Moon,
    Sun,
    Shield,
    Smartphone,
    Globe,
    Database,
    Trash2,
    ChevronRight,
    Monitor
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function Settings() {
    const [notifications, setNotifications] = useState({
        workouts: true,
        reminders: true,
        social: false,
        news: true
    });

    const toggleNotification = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-10">
            <div>
                <h1 className="text-3xl font-black font-outfit uppercase tracking-wider text-gradient">Preferences</h1>
                <p className="text-gray-500 font-medium">Customize your FitFlow experience</p>
            </div>

            <div className="grid gap-6">
                {/* Appearance */}
                <GlassCard className="p-8">
                    <h3 className="text-lg font-black font-outfit uppercase tracking-widest mb-8 flex items-center gap-2">
                        <Monitor size={18} className="text-primary" /> Appearance
                    </h3>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-bold">Dark Mode</h4>
                                <p className="text-xs text-gray-500">The premium OLED optimized interface.</p>
                            </div>
                            <div className="flex bg-white/5 p-1 rounded-xl">
                                <button className="px-4 py-2 bg-primary rounded-lg text-white text-xs font-black"><Moon size={14} /></button>
                                <button className="px-4 py-2 rounded-lg text-gray-500 text-xs font-black hover:text-white transition-colors"><Sun size={14} /></button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-6 border-t border-white/5">
                            <div>
                                <h4 className="font-bold">Accent Color</h4>
                                <p className="text-xs text-gray-500">Choose your brand vibe.</p>
                            </div>
                            <div className="flex gap-2">
                                {['bg-purple-600', 'bg-blue-600', 'bg-emerald-600', 'bg-pink-600'].map(c => (
                                    <button key={c} className={cn("w-6 h-6 rounded-full border-2 border-[#030303] ring-1 ring-white/10", c)} />
                                ))}
                            </div>
                        </div>
                    </div>
                </GlassCard>

                {/* Notifications */}
                <GlassCard className="p-8">
                    <h3 className="text-lg font-black font-outfit uppercase tracking-widest mb-8 flex items-center gap-2">
                        <Bell size={18} className="text-pink-500" /> Notifications
                    </h3>

                    <div className="space-y-6">
                        {[
                            { key: 'workouts' as const, label: 'Workout Reminders', desc: 'Alerts before your scheduled sessions.' },
                            { key: 'reminders' as const, label: 'Activity Nuggets', desc: 'Daily motivation and consistency nudges.' },
                            { key: 'social' as const, label: 'Social Interactions', desc: 'When people react to your milestones.' },
                        ].map(item => (
                            <div key={item.key} className="flex items-center justify-between">
                                <div>
                                    <h4 className="font-bold">{item.label}</h4>
                                    <p className="text-xs text-gray-500">{item.desc}</p>
                                </div>
                                <button
                                    onClick={() => toggleNotification(item.key)}
                                    className={cn(
                                        "w-12 h-6 rounded-full transition-all duration-300 relative",
                                        notifications[item.key] ? "bg-primary" : "bg-white/10"
                                    )}
                                >
                                    <motion.div
                                        animate={{ x: notifications[item.key] ? 24 : 4 }}
                                        className="w-4 h-4 bg-white rounded-full absolute top-1"
                                    />
                                </button>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                {/* Units & Language */}
                <div className="grid md:grid-cols-2 gap-6">
                    <GlassCard className="p-8">
                        <h3 className="text-sm font-black font-outfit uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Globe size={16} className="text-emerald-500" /> Measurement
                        </h3>
                        <div className="flex bg-white/5 p-1 rounded-xl">
                            <button className="flex-1 py-3 bg-white/5 rounded-lg text-[10px] font-black uppercase tracking-widest text-primary">Metric (kg/cm)</button>
                            <button className="flex-1 py-3 rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-500">Imperial (lb/in)</button>
                        </div>
                    </GlassCard>

                    <GlassCard className="p-8">
                        <h3 className="text-sm font-black font-outfit uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Smartphone size={16} className="text-amber-500" /> Device Sync
                        </h3>
                        <Button variant="secondary" className="w-full text-xs py-3 justify-between">
                            SAMSUNG HEALTH <ChevronRight size={14} />
                        </Button>
                    </GlassCard>
                </div>

                {/* Data Management */}
                <GlassCard className="p-8 border-red-500/10">
                    <h3 className="text-lg font-black font-outfit uppercase tracking-widest mb-8 flex items-center gap-2">
                        <Database size={18} className="text-red-500" /> Data Storage
                    </h3>

                    <div className="flex flex-col md:flex-row gap-4">
                        <Button variant="secondary" className="flex-1">EXPORT DATA (JSON)</Button>
                        <Button variant="danger" className="flex-1">
                            <Trash2 size={18} /> CLEAR ALL DATA
                        </Button>
                    </div>
                    <p className="text-center text-[10px] font-bold text-gray-600 uppercase tracking-widest mt-6">All data is currently stored locally in your browser cache.</p>
                </GlassCard>
            </div>
        </div>
    );
}
