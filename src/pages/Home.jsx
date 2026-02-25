import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ChevronRight, Play, Star, Headphones, Clock, BookOpen } from 'lucide-react';
import SurahCard from '../components/SurahCard';
import ProgressBar from '../components/ProgressBar';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

import { arabicSurahNames } from '../data/surahs';

const Home = () => {
    const { surahs, progressPercentage, readingProgress, dailyAyah } = useApp();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSurahs = surahs.filter(s =>
        s.transliteration.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.id.toString() === searchTerm ||
        arabicSurahNames[s.id - 1].includes(searchTerm)
    );

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05
            }
        }
    };

    return (
        <div className="pb-24 pt-4 px-4 max-w-7xl mx-auto space-y-12">
            {/* Hero Banner - Majestic Islamic Style */}
            <motion.section
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative rounded-[40px] overflow-hidden emerald-gradient p-8 md:p-14 text-white shadow-2xl islamic-pattern border border-white/10"
            >
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-[0.2em] text-islamic-gold shadow-lg">
                            <Headphones className="w-3.5 h-3.5" /> Listen to the Divine Revelation
                        </div>
                        <h1 className="text-5xl md:text-7xl font-extrabold font-serif leading-tight drop-shadow-lg">
                            القرآن <span className="text-islamic-gold">الكريم</span>
                        </h1>
                        <p className="opacity-80 max-w-lg text-xl leading-relaxed font-medium font-serif">
                            Explore the beautiful recitations and timeless wisdom of the Holy Qur'an.
                        </p>

                        {readingProgress && (
                            <div className="flex items-center gap-3 text-white/60 mb-8 animate-in fade-in slide-in-from-left duration-700">
                                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                                    <Clock className="w-4 h-4 text-islamic-gold" />
                                </div>
                                <span className="text-sm font-medium tracking-wide">
                                    Last saved: <span className="text-white font-bold">{surahs[readingProgress.surah - 1]?.transliteration} • Ayah {readingProgress.ayah}</span>
                                </span>
                            </div>
                        )}

                        <div className="flex flex-wrap gap-4 pt-4">
                            <Link
                                to={`/surah/${readingProgress.surah}`}
                                state={{ scrollToAyah: readingProgress.ayah || 1 }}
                            >
                                <motion.button
                                    whileHover={{ y: -5, scale: 1.02, boxShadow: "0 20px 40px -10px rgba(212,175,55,0.4)" }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-islamic-gold to-amber-500 text-islamic-emerald font-black rounded-2xl shadow-[0_15px_30px_-10px_rgba(212,175,55,0.3)] transition-all text-lg group"
                                >
                                    <span className="bg-white/20 p-1.5 rounded-xl group-hover:rotate-12 transition-transform">
                                        <BookOpen className="w-5 h-5" />
                                    </span>
                                    Continue Reading <ChevronRight className="w-6 h-6" />
                                </motion.button>
                            </Link>

                            <Link to="/surah/1">
                                <motion.button
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-center gap-3 px-10 py-5 bg-white/10 backdrop-blur-md text-white font-black rounded-2xl border border-white/20 hover:bg-white/20 transition-all text-lg"
                                >
                                    Start Fresh
                                </motion.button>
                            </Link>
                        </div>
                    </div>

                    <div className="hidden lg:flex items-center justify-center relative">
                        {/* Progress Indicator */}
                        <div className="relative w-64 h-64 flex items-center justify-center">
                            <svg className="w-full h-full -rotate-90 drop-shadow-2xl">
                                <circle cx="128" cy="128" r="110" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
                                <motion.circle
                                    cx="128"
                                    cy="128"
                                    r="110"
                                    fill="transparent"
                                    stroke="#d4af37"
                                    strokeWidth="12"
                                    strokeDasharray={2 * Math.PI * 110}
                                    initial={{ strokeDashoffset: 2 * Math.PI * 110 }}
                                    animate={{ strokeDashoffset: 2 * Math.PI * 110 * (1 - progressPercentage / 100) }}
                                    transition={{ duration: 2, ease: "easeOut" }}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <div className="text-5xl font-black text-white font-serif">{Math.round(progressPercentage)}%</div>
                                <div className="text-[10px] uppercase font-black tracking-[0.3em] opacity-50">Progress</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-0 right-0 p-12 opacity-10 hidden xl:block">
                    <Star className="w-64 h-64 text-white rotate-12" />
                </div>
            </motion.section>

            {/* Daily Verse Section */}
            {dailyAyah && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-10 flex flex-col items-center justify-center relative overflow-hidden group shadow-xl border-islamic-gold/10 manuscript-card"
                >
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-islamic-gold to-transparent"></div>
                    <div className="mb-6 p-4 rounded-[20px] bg-islamic-emerald/10 text-islamic-emerald">
                        <Star className="w-8 h-8 fill-current" />
                    </div>
                    <h4 className="font-extrabold mb-6 uppercase tracking-[0.2em] text-sm text-islamic-emerald">Verse of the Day</h4>
                    <p className="arabic-text text-3xl md:text-5xl text-center leading-[2] px-2 max-w-4xl text-black">
                        {dailyAyah.text}
                    </p>
                    <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 w-full text-center">
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                            {surahs[dailyAyah.surah - 1]?.transliteration} • Ayah {dailyAyah.ayah}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Surah List Section */}
            <section className="space-y-10 pt-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-islamic-emerald dark:text-islamic-gold">
                            Surah List
                        </h2>
                        <p className="mt-3 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.15em] text-xs">Explore all 114 Chapters from the Holy Qur'an</p>
                    </div>
                    <div className="relative w-full md:w-[400px] group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-islamic-gold transition-colors" />
                        <input
                            type="text"
                            placeholder="Search Surah..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-16 pr-8 py-5 bg-white dark:bg-emerald-950/20 border border-islamic-emerald/10 dark:border-islamic-gold/10 rounded-[24px] focus:ring-4 focus:ring-islamic-gold/10 focus:border-islamic-gold outline-none transition-all dark:text-white text-lg placeholder:text-slate-400 font-serif"
                        />
                    </div>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredSurahs.map((surah, idx) => (
                            <SurahCard key={surah.id} surah={surah} index={idx} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </section>
        </div>
    );
};

export default Home;
