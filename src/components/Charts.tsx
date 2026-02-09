'use client';

import React, { useMemo, memo } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    LineChart,
    Line
} from 'recharts';

export const PerformanceChart = memo(({ data }: { data: any[] }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
                <defs>
                    <linearGradient id="colorXP" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#9333ea" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#666', fontSize: 10, fontWeight: 'bold' }}
                />
                <YAxis hide />
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'rgba(10,10,10,0.8)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '16px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
                    }}
                    itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area
                    type="monotone"
                    dataKey="xp"
                    stroke="#9333ea"
                    strokeWidth={4}
                    fillOpacity={1}
                    fill="url(#colorXP)"
                />
            </AreaChart>
        </ResponsiveContainer>
    );
});

PerformanceChart.displayName = 'PerformanceChart';

export const WeightChart = memo(({ data }: { data: any[] }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
                <Line
                    type="step"
                    dataKey="weight"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={false}
                />
            </LineChart>
        </ResponsiveContainer>
    );
});

WeightChart.displayName = 'WeightChart';

export const BalanceChart = memo(({ data }: { data: any[] }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#666', fontSize: 10, fontWeight: 'bold' }}
                />
                <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                    contentStyle={{
                        backgroundColor: 'rgba(10,10,10,0.8)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '16px'
                    }}
                />
                <Bar dataKey="value" fill="#9333ea" radius={[10, 10, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
});

BalanceChart.displayName = 'BalanceChart';
