import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { ChevronLeft, ChevronRight, Type, BookOpen, Clock, Settings2, Play, Pause } from 'lucide-react';
import Ayah from '../components/Ayah';
import { motion, AnimatePresence } from 'framer-motion';
import { arabicSurahNames } from '../data/surahs';

const SurahPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const surahId = parseInt(id);
    const { getSurahData, surahs, fontSize, setFontSize, bookmarks, readingProgress } = useApp();
    const { playAyah, currentAudio, isPlaying, togglePlay } = useAudio();
    const [showControls, setShowControls] = useState(false);
    const [lastReadAyahId, setLastReadAyahId] = useState(null);

    const surahInfo = surahs[surahId - 1];
    const ayahs = useMemo(() => getSurahData(surahId), [surahId, getSurahData]);
    const arabicName = arabicSurahNames[surahId - 1];

    const isSurahPlaying = isPlaying && currentAudio?.surah === surahId;

    const scrollToAyahId = location.state?.scrollToAyah;

    const [isLoading, setIsLoading] = useState(!!scrollToAyahId);

    useEffect(() => {
        // Only scroll if we have a scrollToAyah in state
        if (scrollToAyahId) {
            setLastReadAyahId(scrollToAyahId);

            // Premium feel: Loading spinner for 0.5s 
            const loadingTimer = setTimeout(() => {
                setIsLoading(false);
            }, 500);

            // Smooth scroll
            const scrollTimer = setTimeout(() => {
                const element = document.getElementById(`ayah-${scrollToAyahId}`);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 600);

            // Highlight glow effect
            const glowTimer = setTimeout(() => {
                setLastReadAyahId(null);
            }, 3000);

            return () => {
                clearTimeout(loadingTimer);
                clearTimeout(scrollTimer);
                clearTimeout(glowTimer);
            };
        } else {
            window.scrollTo(0, 0);
            setIsLoading(false);
            setLastReadAyahId(null);
        }
    }, [surahId, scrollToAyahId]);

    if (!surahInfo) return <div className="min-h-screen flex items-center justify-center font-sans text-slate-500">Surah not found</div>;

    const nextSurah = surahId < 114 ? surahId + 1 : null;
    const prevSurah = surahId > 1 ? surahId - 1 : null;

    const isBismillahNeeded = surahId !== 1 && surahId !== 9;

    return (
        <div className="min-h-screen pb-32 pt-12 md:pt-24 px-4 islamic-pattern">
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-islamic-emerald/95 backdrop-blur-md flex flex-col items-center justify-center text-white"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-16 h-16 border-4 border-islamic-gold border-t-transparent rounded-full mb-6"
                        />
                        <p className="text-xl font-black font-serif tracking-wide italic">Bismillah...</p>
                        <p className="text-sm opacity-60 mt-2 font-medium">Resuming your spiritual journey</p>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="max-w-5xl mx-auto">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative manuscript-card overflow-hidden p-10 md:p-14 mb-10 text-center shadow-2xl border-islamic-gold/20"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-islamic-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-islamic-emerald/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

                    <div className="flex items-center justify-between mb-10 relative z-10">
                        {prevSurah ? (
                            <Link
                                to={`/surah/${prevSurah}`}
                                className="p-3.5 rounded-2xl bg-islamic-emerald/5 text-islamic-emerald hover:bg-islamic-emerald/10 transition-all border border-islamic-emerald/10 shadow-sm"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </Link>
                        ) : <div className="w-14" />}

                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 rounded-2xl bg-islamic-emerald text-white flex items-center justify-center font-black mb-3 shadow-lg">
                                {surahId}
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-black mt-1 leading-tight font-serif drop-shadow-sm">{surahInfo.transliteration}</h1>
                            <p className="opacity-70 text-[10px] font-black tracking-[0.3em] uppercase mt-3 text-islamic-emerald">{surahInfo.type} • {surahInfo.totalAyahs} Ayahs</p>
                        </div>

                        {nextSurah ? (
                            <Link
                                to={`/surah/${nextSurah}`}
                                className="p-3.5 rounded-2xl bg-islamic-emerald/5 text-islamic-emerald hover:bg-islamic-emerald/10 transition-all border border-islamic-emerald/10 shadow-sm"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </Link>
                        ) : <div className="w-14" />}
                    </div>

                    <div className="arabic-text text-6xl md:text-8xl text-islamic-gold drop-shadow-md leading-relaxed mb-10 font-bold">
                        {arabicName}
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => isSurahPlaying ? togglePlay() : playAyah(surahId, 1)}
                        className={`flex items-center gap-3 px-10 py-5 rounded-2xl mx-auto font-black transition-all shadow-xl ${isSurahPlaying ? 'bg-orange-500 text-white shadow-orange-500/30' : 'bg-islamic-emerald text-white hover:bg-emerald-800 shadow-islamic-emerald/20'}`}
                    >
                        {isSurahPlaying ? (
                            <>
                                <Pause className="w-5 h-5 fill-current" />
                                <span>Pause Recitation</span>
                            </>
                        ) : (
                            <>
                                <Play className="w-5 h-5 fill-current" />
                                <span>Play Full Surah</span>
                            </>
                        )}
                    </motion.button>
                </motion.div>

                {/* Font controls - Floating/Pinned */}
                <div className="sticky top-28 z-40 mb-10 pointer-events-none flex justify-end">
                    <motion.div
                        initial={false}
                        animate={{ width: showControls ? 'auto' : '52px' }}
                        className="pointer-events-auto bg-emerald-900/90 backdrop-blur-md text-white rounded-2xl shadow-2xl flex items-center gap-4 p-3 border border-islamic-gold/30 ring-1 ring-white/10"
                    >
                        {showControls && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-4 pr-2 pl-1"
                            >
                                <button
                                    onClick={() => setFontSize(Math.max(16, fontSize - 2))}
                                    className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                                >
                                    <span className="text-sm font-bold">A</span>
                                </button>
                                <span className="text-sm font-extrabold min-w-[2ch]">{fontSize}</span>
                                <button
                                    onClick={() => setFontSize(Math.min(48, fontSize + 2))}
                                    className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                                >
                                    <span className="text-xl font-bold leading-none">A</span>
                                </button>
                            </motion.div>
                        )}
                        <button
                            onClick={() => setShowControls(!showControls)}
                            className="w-9 h-9 flex items-center justify-center hover:scale-110 transition-transform"
                        >
                            <Settings2 className="w-5 h-5" />
                        </button>
                    </motion.div>
                </div>

                {/* Content Section */}
                <div className="glass-card p-6 md:p-14 mb-10 bg-transparent shadow-none border-none">
                    {isBismillahNeeded && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center mb-16"
                        >
                            <div className="arabic-text text-4xl md:text-5xl text-islamic-gold/90 mb-8 font-medium drop-shadow-sm">
                                بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ
                            </div>
                            <div className="w-40 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent mx-auto"></div>
                        </motion.div>
                    )}

                    <div className="space-y-6">
                        {ayahs.map((ayah, idx) => (
                            <Ayah
                                key={`${ayah.surah}-${ayah.ayah}`}
                                ayah={ayah}
                                index={idx}
                                isBookmarked={bookmarks.some(b => b.surah === ayah.surah && b.ayah === ayah.ayah)}
                                isHighlighted={ayah.ayah === lastReadAyahId || (currentAudio?.surah === surahId && currentAudio?.ayah === ayah.ayah)}
                            />
                        ))}
                    </div>
                </div>

                {/* Footer Navigation */}
                <div className="flex items-center justify-between mt-auto px-6 mb-10">
                    {prevSurah && (
                        <Link to={`/surah/${prevSurah}`} className="flex items-center gap-2 group text-white/40 hover:text-islamic-gold transition-all font-bold text-sm bg-white/5 px-6 py-3 rounded-2xl border border-white/5">
                            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            <span>Previous Surah</span>
                        </Link>
                    )}
                    {nextSurah && (
                        <Link to={`/surah/${nextSurah}`} className="flex items-center gap-2 group ml-auto text-white/40 hover:text-islamic-gold transition-all font-bold text-sm bg-white/5 px-6 py-3 rounded-2xl border border-white/5">
                            <span>Next Surah</span>
                            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SurahPage;
