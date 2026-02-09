'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    BarChart3,
    Calendar,
    Dumbbell,
    LayoutDashboard,
    Library,
    PlusCircle,
    Settings,
    User,
    Flame,
    Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Badge } from './UI';

const NAV_ITEMS = [
    { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
    { href: '/workout-builder', label: 'Plan', icon: PlusCircle },
    { href: '/focus', label: 'Workout', icon: Dumbbell, highlight: true, prefetch: true },
    { href: '/progress', label: 'Stats', icon: BarChart3, prefetch: true },
    { href: '/profile', label: 'Me', icon: User },
];

const SIDEBAR_ITEMS = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/workout-builder', label: 'Workout Builder', icon: PlusCircle },
    { href: '/exercise-library', label: 'Movement Library', icon: Library },
    { href: '/progress', label: 'Analytics', icon: BarChart3, prefetch: true },
    { href: '/calendar', label: 'Schedule', icon: Calendar },
    { href: '/profile', label: 'My Account', icon: User },
    { href: '/settings', label: 'System Settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden lg:flex flex-col w-[300px] h-screen glass-card rounded-none border-y-0 border-l-0 sticky top-0 bg-[#000000]/40 backdrop-blur-3xl z-40">
            <div className="p-10">
                <div className="flex items-center gap-4 group">
                    <div className="w-14 h-14 premium-gradient rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden">
                        <Zap className="text-white relative z-10" size={32} fill="currentColor" />
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-white italic tracking-tighter leading-none">FITFLOW</h1>
                        <span className="text-[10px] tracking-[0.4em] font-black text-primary uppercase ml-1 opacity-80">Evolution</span>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-5 mt-4 space-y-2">
                <p className="px-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4">Core Hub</p>
                {SIDEBAR_ITEMS.slice(0, 4).map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            prefetch={item.prefetch}
                            className={cn(
                                "flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group relative",
                                isActive
                                    ? "bg-white/[0.04] text-white shadow-sm"
                                    : "hover:bg-white/[0.02] text-gray-400 hover:text-white"
                            )}
                        >
                            <Icon size={20} className={cn("transition-all duration-500", isActive ? "text-primary scale-110" : "group-hover:scale-110 group-hover:text-primary/70")} />
                            <span className={cn("font-black text-[11px] uppercase tracking-[0.15em]", isActive ? "text-white" : "text-gray-500 group-hover:text-gray-300")}>{item.label}</span>

                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active"
                                    className="absolute left-0 w-1 h-6 bg-primary rounded-r-full shadow-[0_0_15px_var(--primary)]"
                                />
                            )}
                        </Link>
                    );
                })}

                <div className="my-10 h-px bg-white/[0.03] mx-5" />
                <p className="px-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4">Configure</p>
                {SIDEBAR_ITEMS.slice(4).map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group",
                                isActive
                                    ? "bg-white/[0.04] text-white"
                                    : "hover:bg-white/[0.02] text-gray-400 hover:text-white"
                            )}
                        >
                            <Icon size={20} className={cn("transition-all", isActive ? "text-primary" : "text-gray-500 group-hover:text-gray-300")} />
                            <span className={cn("font-bold text-[11px] uppercase tracking-[0.1em]", isActive ? "text-white" : "text-gray-500")}>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-8">
                <div className="p-7 rounded-[32px] bg-white/[0.02] border border-white/[0.04] space-y-5">
                    <div className="flex items-center justify-between">
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.25em]">Session Load</p>
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse" />
                    </div>
                    <div className="space-y-3">
                        <div className="w-full bg-white/[0.03] h-1.5 rounded-full overflow-hidden">
                            <div style={{ width: '65%' }} className="premium-gradient h-full rounded-full" />
                        </div>
                        <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest text-center italic">Ready for max effort</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-[100px] bg-[#000000]/80 backdrop-blur-3xl border-t border-white/[0.05] flex items-center justify-around px-6 z-50 pb-8 safe-bottom">
            {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                if (item.highlight) {
                    return (
                        <Link key={item.href} href={item.href} prefetch={item.prefetch} className="relative z-10 -top-8 tap-highlight-none">
                            <div className="relative group">
                                <motion.div
                                    whileTap={{ scale: 0.9 }}
                                    className="w-16 h-16 premium-gradient rounded-[24px] shadow-[0_15px_30px_rgba(168,85,247,0.4)] ring-[8px] ring-black flex items-center justify-center relative overflow-hidden"
                                >
                                    <Icon size={32} className="text-white drop-shadow-xl" />
                                    <div className="absolute inset-0 bg-white/20 opacity-0 active:opacity-100 transition-opacity" />
                                </motion.div>
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-dot-center"
                                        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full blur-[1px] shadow-[0_0_10px_var(--primary)]"
                                    />
                                )}
                            </div>
                        </Link>
                    );
                }

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        prefetch={item.prefetch}
                        className={cn(
                            "flex flex-col items-center gap-2 transition-all duration-300 relative z-10 tap-highlight-none active:scale-90",
                            isActive ? "text-primary" : "text-gray-500"
                        )}
                    >
                        <div className="relative">
                            <Icon size={24} className={cn("transition-all duration-300", isActive ? "drop-shadow-[0_0_8px_var(--primary-glow)]" : "")} />
                            {isActive && (
                                <motion.div
                                    layoutId="nav-glow-item"
                                    className="absolute inset-0 bg-primary/20 blur-xl rounded-full"
                                />
                            )}
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-tighter">{item.label}</span>
                        {isActive && (
                            <motion.div
                                layoutId="nav-dot"
                                className="absolute -bottom-4 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_var(--primary)]"
                            />
                        )}
                    </Link>
                );
            })}
        </nav>
    );
}
