'use client';

import React from 'react';
import { Sidebar, BottomNav } from './Navigation';
import { AppProvider } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { Sun, Moon } from 'lucide-react';

export function ApplicationShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [theme, setTheme] = React.useState<'dark' | 'light'>('dark');

    const toggleTheme = React.useCallback(() => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
        document.documentElement.classList.toggle('light', nextTheme === 'light');
    }, [theme]);

    return (
        <AppProvider>
            <div className="flex min-h-screen bg-background transition-colors duration-700 selection:bg-primary/30 selection:text-white">
                <Sidebar />
                <main className="flex-1 pb-32 lg:pb-0 relative">
                    {/* Real App Top Bar (Mobile Only) */}
                    <header className="lg:hidden h-20 px-6 flex items-center justify-between sticky top-0 z-50 glass-card rounded-none border-x-0 border-t-0 bg-background/60">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center">
                                <span className="text-white font-black italic text-xs">FF</span>
                            </div>
                            <span className="font-black italic text-sm tracking-tighter">FITFLOW</span>
                        </div>
                        <button
                            onClick={toggleTheme}
                            className="w-10 h-10 rounded-xl soft-glass flex items-center justify-center active:scale-90 transition-all"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'dark' ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-indigo-400" />}
                        </button>
                    </header>

                    {/* Desktop Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="hidden lg:flex fixed top-8 right-10 z-[110] w-12 h-12 rounded-2xl soft-glass items-center justify-center hover:bg-white/[0.05] active:scale-95 transition-all shadow-2xl group border border-white/10"
                        aria-label="Toggle Theme"
                    >
                        <div className="relative w-6 h-6 overflow-hidden">
                            <AnimatePresence mode="wait">
                                {theme === 'dark' ? (
                                    <motion.div
                                        key="sun"
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -20, opacity: 0 }}
                                        className="absolute inset-0 flex items-center justify-center"
                                    >
                                        <Sun size={20} className="text-yellow-400" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="moon"
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -20, opacity: 0 }}
                                        className="absolute inset-0 flex items-center justify-center"
                                    >
                                        <Moon size={20} className="text-indigo-400" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </button>

                    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 lg:py-16">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={pathname}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{
                                    duration: 0.25,
                                    ease: [0.23, 1, 0.32, 1]
                                }}
                            >
                                {children}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </main>
                <BottomNav />
            </div>
        </AppProvider>
    );
}
