'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { GlassCard, Button, Badge } from '@/components/UI';
import {
    User,
    Weight,
    ArrowUp,
    Settings as SettingsIcon,
    Mail,
    Edit2,
    Trophy,
    Activity
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Profile() {
    const { user, updateUser } = useApp();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(user);

    const handleSave = () => {
        updateUser(formData);
        setIsEditing(false);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-10">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-black font-outfit uppercase tracking-wider text-gradient">Your Profile</h1>
                <Button variant="secondary" size="sm" onClick={() => setIsEditing(!isEditing)}>
                    {isEditing ? 'Cancel' : (
                        <>
                            <Edit2 size={16} /> Edit Profile
                        </>
                    )}
                </Button>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <GlassCard className="p-8 text-center bg-white/5 border-none">
                        <div className="w-24 h-24 rounded-full premium-gradient mx-auto flex items-center justify-center text-4xl font-black text-white shadow-2xl relative">
                            {user.name[0]}
                            <div className="absolute -bottom-2 -right-2 bg-black border-2 border-primary w-10 h-10 rounded-full flex items-center justify-center text-xs font-black">
                                Lvl {user.level}
                            </div>
                        </div>
                        <h2 className="text-2xl font-black font-outfit mt-6 uppercase tracking-tight">{user.name}</h2>
                        <div className="flex flex-col items-center gap-1 mt-2">
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ">Joined {new Date(user.joinDate).toLocaleDateString()}</p>
                            <Badge variant="pink">Elite Member</Badge>
                        </div>

                        <div className="flex justify-around mt-8 pt-8 border-t border-white/5">
                            <div>
                                <p className="text-lg font-black font-outfit italic">{user.streak}</p>
                                <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">Streak</p>
                            </div>
                            <div>
                                <p className="text-lg font-black font-outfit italic">87</p>
                                <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">Total</p>
                            </div>
                            <div>
                                <p className="text-lg font-black font-outfit italic">12k</p>
                                <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">XP</p>
                            </div>
                        </div>
                    </GlassCard>

                    <div className="space-y-4">
                        <h3 className="text-xs font-black font-outfit uppercase tracking-widest text-gray-500">Fast Actions</h3>
                        <Button variant="secondary" className="w-full justify-start text-xs"><Trophy size={14} /> Achievements</Button>
                        <Button variant="secondary" className="w-full justify-start text-xs"><Activity size={14} /> Body Stats History</Button>
                        <Button variant="secondary" className="w-full justify-start text-xs"><Mail size={14} /> Support Center</Button>
                    </div>
                </div>

                <div className="lg:col-span-3 space-y-8">
                    <GlassCard className="p-8">
                        <h3 className="text-xl font-black font-outfit uppercase tracking-widest mb-8 border-b border-white/5 pb-4">Personal Metrics</h3>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl text-primary"><Weight size={20} /></div>
                                    <div className="flex-1">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Current Weight</label>
                                        {isEditing ? (
                                            <input
                                                type="number"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-white font-black"
                                                value={formData.stats.weight}
                                                onChange={(e) => setFormData({ ...formData, stats: { ...formData.stats, weight: parseFloat(e.target.value) } })}
                                            />
                                        ) : (
                                            <p className="text-xl font-black font-outfit italic">{user.stats.weight} KG</p>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl text-pink-500"><ArrowUp size={20} /></div>
                                    <div className="flex-1">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Height</label>
                                        {isEditing ? (
                                            <input
                                                type="number"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-white font-black"
                                                value={formData.stats.height}
                                                onChange={(e) => setFormData({ ...formData, stats: { ...formData.stats, height: parseFloat(e.target.value) } })}
                                            />
                                        ) : (
                                            <p className="text-xl font-black font-outfit italic">{user.stats.height} CM</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl text-emerald-500"><Activity size={20} /></div>
                                    <div className="flex-1">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Body Fat %</label>
                                        <p className="text-xl font-black font-outfit italic">18.5%</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl text-amber-500"><User size={20} /></div>
                                    <div className="flex-1">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Full Name</label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-white font-black"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        ) : (
                                            <p className="text-xl font-black font-outfit italic">{user.name}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {isEditing && (
                            <div className="mt-8 flex justify-end gap-4">
                                <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>Cancel</Button>
                                <Button size="sm" onClick={handleSave}>Save Changes</Button>
                            </div>
                        )}
                    </GlassCard>

                    <div className="grid md:grid-cols-2 gap-8">
                        <GlassCard className="p-8">
                            <h3 className="text-lg font-black font-outfit uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Weekly Goal</h3>
                            <div className="space-y-6">
                                <div className="flex justify-between items-end">
                                    <p className="text-3xl font-black font-outfit italic">4/5</p>
                                    <p className="text-xs font-bold text-gray-500 uppercase">Sessions Done</p>
                                </div>
                                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full premium-gradient w-[80%]" />
                                </div>
                                <p className="text-[10px] text-gray-400 font-medium">Almost there! One more session to hit your weekly target.</p>
                            </div>
                        </GlassCard>

                        <GlassCard className="p-8">
                            <h3 className="text-lg font-black font-outfit uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Pro Status</h3>
                            <div className="space-y-4">
                                <p className="text-sm font-medium text-gray-300">Your pro subscription expires in <span className="text-white font-bold">245 days</span>.</p>
                                <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                                    <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Benefit Unlocked</p>
                                    <p className="text-xs text-purple-200">Personalized AI workout generation with FitBot.</p>
                                </div>
                                <Button variant="secondary" className="w-full text-xs py-2">MANAGE SUBSCRIPTION</Button>
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </div>
    );
}
