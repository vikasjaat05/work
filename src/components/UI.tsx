'use client';

import React, { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

// --- Types ---
export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    glow?: boolean;
    hoverable?: boolean;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'premium' | 'white';
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    children: React.ReactNode;
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

// --- Components ---

/**
 * Premium GlassCard with optimized rendering and native-like elevation
 */
export const GlassCard = memo(({ children, className, glow = false, hoverable = true, ...props }: GlassCardProps) => {
    return (
        <div
            className={cn(
                "glass-card border-white/[0.06] dark:border-white/[0.04] transition-all duration-500",
                glow && "glow-purple",
                hoverable && "hover:border-white/10 hover:bg-white/[0.02] active:scale-[0.99]",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
});

GlassCard.displayName = 'GlassCard';

/**
 * High-performance Button with native app physics
 */
export const Button = memo(({
    children,
    variant = 'primary',
    size = 'md',
    className,
    isLoading,
    disabled,
    leftIcon,
    rightIcon,
    ...props
}: ButtonProps) => {

    const variants = {
        primary: "bg-primary text-white hover:bg-primary/90 shadow-[0_8px_16px_-4px_rgba(147,51,234,0.3)]",
        premium: "premium-gradient text-white shadow-[0_12px_24px_-8px_rgba(168,85,247,0.5)] glow-purple",
        secondary: "bg-white/5 text-white border border-white/10 hover:bg-white/10",
        white: "bg-white text-black hover:bg-white/90 shadow-lg",
        ghost: "bg-transparent text-gray-500 border border-transparent hover:text-white hover:bg-white/5",
        danger: "bg-red-500/15 text-red-500 hover:bg-red-500/25 border border-red-500/20"
    };

    const sizes = {
        xs: "px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg",
        sm: "px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl",
        md: "px-6 py-3.5 text-sm font-black rounded-2xl",
        lg: "px-8 py-4 text-base font-black rounded-[22px]",
        xl: "px-10 py-5 text-xl font-black rounded-[28px]"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.97 }}
            className={cn(
                "inline-flex items-center justify-center gap-2.5 font-sans transition-all duration-300 outline-none select-none tap-highlight-none",
                "disabled:opacity-30 disabled:cursor-not-allowed disabled:grayscale disabled:scale-100",
                variants[variant],
                sizes[size],
                className
            )}
            disabled={disabled || isLoading}
            {...props as any}
        >
            <AnimatePresence mode="wait">
                {isLoading ? (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                    >
                        <Loader2 className="animate-spin" size={18} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3"
                    >
                        {leftIcon && <span className="flex-shrink-0 opacity-80">{leftIcon}</span>}
                        <span className="leading-none">{children}</span>
                        {rightIcon && <span className="flex-shrink-0 opacity-80">{rightIcon}</span>}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.button>
    );
});

Button.displayName = 'Button';

/**
 * Minimalist Badge for status and labels
 */
export const Badge = memo(({
    children,
    variant = 'purple',
    className
}: {
    children: React.ReactNode,
    variant?: 'purple' | 'pink' | 'emerald' | 'amber' | 'slate',
    className?: string
}) => {
    const variants = {
        purple: "bg-primary/10 text-primary border-primary/20 shadow-[0_4px_12px_-4px_rgba(147,51,234,0.2)]",
        pink: "bg-secondary/10 text-secondary border-secondary/20",
        emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        slate: "bg-white/5 text-gray-500 border-white/10"
    };

    return (
        <span className={cn(
            "px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border backdrop-blur-md",
            variants[variant],
            className
        )}>
            {children}
        </span>
    );
});

Badge.displayName = 'Badge';
