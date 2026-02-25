import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart2, BookOpen, Clock, Trophy, MapPin, Target, ArrowRight } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Progress = () => {
    const { progressPercentage, readingProgress, surahs } = useApp();

    // Simple Juz calculation (rough estimate for display)
    const totalAyahs = 6236;
    const ayahsPerJuz = totalAyahs / 30;
    const estimatedJuz = Math.floor(readingProgress.completedAyahs.length / ayahsPerJuz) + 1;
    const currentJuzProgress = (readingProgress.completedAyahs.length % ayahsPerJuz) / ayahsPerJuz * 100;

    const stats = [
        { label: 'Total Read', value: readingProgress.completedAyahs.length, icon: BookOpen, sub: '6,236 Ayahs' },
        { label: 'Current Juz', value: Math.min(estimatedJuz, 30), icon: Trophy, sub: 'Goal: 30 Juz' },
        { label: 'Last Surah', value: surahs[readingProgress.surah - 1]?.transliteration || 'None', icon: MapPin, sub: `Ayah ${readingProgress.ayah}` },
        { label: 'Reading Streak', value: '7 Days', icon: Clock, sub: 'Current Goal' },
    ];

    return (
        <div className="pb-24 pt-12 md:pt-24 px-4 max-w-5xl mx-auto space-y-12 font-sans islamic-pattern">
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
            >
                <div className="relative inline-block mb-8">
                    <svg className="w-56 h-56 -rotate-90 drop-shadow-2xl">
                        <circle
                            cx="112"
                            cy="112"
                            r="96"
                            fill="transparent"
                            stroke="currentColor"
                            strokeWidth="10"
                            className="text-white/5"
                        />
                        <motion.circle
                            cx="112"
                            cy="112"
                            r="96"
                            fill="transparent"
                            stroke="#d4af37"
                            strokeWidth="12"
                            strokeDasharray={2 * Math.PI * 96}
                            initial={{ strokeDashoffset: 2 * Math.PI * 96 }}
                            animate={{ strokeDashoffset: 2 * Math.PI * 96 * (1 - progressPercentage / 100) }}
                            transition={{ duration: 2, ease: "easeOut" }}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                        <div className="text-5xl font-black text-white drop-shadow-xl font-serif italic text-islamic-gold">{Math.round(progressPercentage)}%</div>
                        <div className="text-[10px] uppercase tracking-[0.3em] opacity-40 font-black mt-1 text-white">Full Journey</div>
                    </div>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white font-serif italic">The Path Traversed</h1>
                <p className="text-white/40 font-medium max-w-md mx-auto mt-3">"The best among you are those who learn the Qur'an and teach it." (PBUH)</p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass-card p-6 text-center border-white/5 bg-emerald-950/40 hover:border-islamic-gold/30 transition-all shadow-xl group"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-islamic-gold group-hover:text-islamic-emerald transition-all duration-500 border border-white/10">
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-2">{stat.label}</div>
                        <div className="font-extrabold text-xl text-white mb-1 font-serif">{stat.value}</div>
                        <div className="text-[10px] font-black text-islamic-gold/60 uppercase tracking-widest">{stat.sub}</div>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card p-8 md:p-12 space-y-12 border-white/5 bg-emerald-950/40 shadow-2xl"
            >
                <div className="max-w-3xl">
                    <ProgressBar
                        label="Overall Completion"
                        sublabel="Progress across the 114 Sacred Surahs"
                        value={progressPercentage}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-10 border-t border-white/5">
                    <div className="space-y-6">
                        <h4 className="flex items-center gap-3 font-black text-islamic-gold uppercase tracking-[0.2em] text-xs font-serif italic">
                            <Target className="w-5 h-5" /> Current Juz {Math.min(estimatedJuz, 30)}
                        </h4>
                        <ProgressBar
                            label={`Juz ${Math.min(estimatedJuz, 30)} Status`}
                            value={currentJuzProgress}
                        />
                    </div>
                    <div className="bg-white/5 rounded-3xl p-8 border border-white/5 shadow-inner flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                            <Trophy className="w-32 h-32" />
                        </div>
                        <h4 className="font-extrabold text-white mb-3 text-xl font-serif italic">Daily Goal</h4>
                        <p className="text-sm text-white/40 leading-relaxed font-medium">
                            Nurture your soul with a consistent effort. Aim for 20 minutes of daily reflection to stay connected with the Divine Wisdom.
                        </p>
                        <Link to={`/surah/${readingProgress.surah}`} className="mt-6">
                            <motion.button
                                whileHover={{ x: 5 }}
                                className="text-islamic-gold text-xs font-black uppercase tracking-[0.2em] flex items-center gap-3 group"
                            >
                                Continue Reading <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </motion.button>
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Progress;
