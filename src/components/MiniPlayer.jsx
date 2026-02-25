import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, Settings, X, ChevronUp, ChevronDown, Music } from 'lucide-react';
import { useAudio } from '../context/AudioContext';
import { useApp } from '../context/AppContext';

const MiniPlayer = () => {
    const {
        currentAudio, isPlaying, togglePlay, playNextAyah, playPreviousAyah,
        audioProgress, seek, currentReciter, reciters, setCurrentReciter,
        playbackSpeed, setPlaybackSpeed
    } = useAudio();
    const { surahs } = useApp();
    const [isExpanded, setIsExpanded] = useState(false);
    const [showReciterList, setShowReciterList] = useState(false);

    if (!currentAudio) return null;

    const surahInfo = surahs[currentAudio.surah - 1];

    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${isExpanded ? 'h-auto' : 'h-20 md:h-24'}`}
        >
            {/* Main Player Container */}
            <div className="bg-[#fdfbf7]/95 backdrop-blur-2xl border-t border-black/5 shadow-[0_-10px_50px_rgba(0,0,0,0.1)] px-4 py-3 md:px-8">

                {/* Progress Bar (at top of mini player) */}
                <div
                    className="absolute top-0 left-0 w-full h-1 bg-black/5 cursor-pointer group"
                    onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const percent = ((e.clientX - rect.left) / rect.width) * 100;
                        seek(percent);
                    }}
                >
                    <div
                        className="h-full bg-emerald-950 relative transition-all duration-300"
                        style={{ width: `${audioProgress}%` }}
                    >
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full scale-0 group-hover:scale-100 transition-transform shadow-lg border-2 border-emerald-950" />
                    </div>
                </div>

                <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 h-full pt-1">
                    {/* Info Section */}
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-black/5 border border-black/5 flex items-center justify-center shrink-0 shadow-inner">
                            <motion.div
                                animate={isPlaying ? { rotate: 360 } : {}}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            >
                                <Music className="w-6 h-6 text-black fill-current opacity-80" />
                            </motion.div>
                        </div>
                        <div className="min-w-0">
                            <h4 className="font-extrabold text-black text-sm md:text-base truncate tracking-tight font-serif italic">
                                {surahInfo?.transliteration} <span className="text-black/60 ml-2 font-medium">Ayah {currentAudio.ayah}</span>
                            </h4>
                            <p className="text-[11px] md:text-xs text-black/70 font-bold uppercase tracking-widest truncate mt-0.5">
                                {currentReciter.name}
                            </p>
                        </div>
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="p-1.5 rounded-lg hover:bg-black/5 text-black/40 md:hidden transition-colors"
                        >
                            {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
                        </button>
                    </div>

                    {/* Controls Section */}
                    <div className="flex items-center gap-3 md:gap-8">
                        <button
                            onClick={playPreviousAyah}
                            className="p-2.5 rounded-full hover:bg-black/5 text-black/40 hover:text-emerald-950 transition-all hover:scale-110 active:scale-90"
                        >
                            <SkipBack className="w-6 h-6" />
                        </button>

                        <motion.button
                            whileHover={{ scale: 1.1, shadow: "0 0 20px rgba(0,0,0,0.1)" }}
                            whileTap={{ scale: 0.95 }}
                            onClick={togglePlay}
                            className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-emerald-950 text-white flex items-center justify-center shadow-xl shadow-black/10 border-4 border-white transition-shadow"
                        >
                            {isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current ml-1" />}
                        </motion.button>

                        <button
                            onClick={playNextAyah}
                            className="p-2.5 rounded-full hover:bg-black/5 text-black/40 hover:text-emerald-950 transition-all hover:scale-110 active:scale-90"
                        >
                            <SkipForward className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Desktop Controls (Settings) */}
                    <div className="hidden lg:flex items-center gap-6 flex-1 justify-end">
                        <div className="flex items-center gap-4 bg-black/5 px-5 py-2.5 rounded-2xl border border-black/5 shadow-inner">
                            <span className="text-[10px] uppercase font-black text-black/30 tracking-widest">Speed</span>
                            <div className="flex gap-4">
                                {[0.5, 1, 1.5, 2].map(speed => (
                                    <button
                                        key={speed}
                                        onClick={() => setPlaybackSpeed(speed)}
                                        className={`text-xs font-black transition-all ${playbackSpeed === speed ? 'text-black scale-110 underline decoration-2' : 'text-black/40 hover:text-black/60'}`}
                                    >
                                        {speed}x
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={() => setShowReciterList(!showReciterList)}
                            className="flex items-center gap-3 px-5 py-2.5 bg-black/10 hover:bg-emerald-950 hover:text-white text-black rounded-2xl border border-black/10 transition-all group font-bold text-xs uppercase tracking-widest"
                        >
                            <Settings className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                            <span>Reciter</span>
                        </button>
                    </div>
                </div>

                {/* Expanded Section (Mobile mostly) */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="lg:hidden border-t border-white/5 mt-5 pt-5 pb-3"
                        >
                            <div className="flex flex-col gap-5">
                                <div className="flex items-center justify-between px-2">
                                    <span className="text-xs font-black text-white/30 uppercase tracking-widest">Speed</span>
                                    <div className="flex items-center gap-6">
                                        {[0.5, 1, 1.5, 2].map(speed => (
                                            <button
                                                key={speed}
                                                onClick={() => setPlaybackSpeed(speed)}
                                                className={`text-sm font-black transition-colors ${playbackSpeed === speed ? 'text-islamic-gold border-b-2 border-islamic-gold pb-0.5' : 'text-white/40'}`}
                                            >
                                                {speed}x
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <button
                                    onClick={() => setShowReciterList(true)}
                                    className="w-full flex items-center justify-center gap-3 py-4 bg-white/10 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-lg active:scale-[0.98] transition-all"
                                >
                                    <Settings className="w-4 h-4" /> Change Reciter
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Reciter Selector Modal */}
            <AnimatePresence>
                {showReciterList && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            className="w-full max-w-lg bg-[#fdfbf7] rounded-[40px] overflow-hidden border border-black/10 shadow-[0_30px_100px_rgba(0,0,0,0.3)]"
                        >
                            <div className="p-8 border-b border-black/5 flex items-center justify-between bg-black/[0.02]">
                                <h3 className="text-2xl font-black text-black flex items-center gap-4 font-serif italic">
                                    <Volume2 className="w-6 h-6 text-black" /> Choice of Reciter
                                </h3>
                                <button
                                    onClick={() => setShowReciterList(false)}
                                    className="p-3 rounded-2xl bg-black/5 hover:bg-black/10 text-black/60 transition-colors"
                                >
                                    <X className="w-7 h-7" />
                                </button>
                            </div>
                            <div className="max-h-[60vh] overflow-y-auto p-6 custom-scrollbar space-y-3">
                                {reciters.map(reciter => (
                                    <button
                                        key={reciter.identifier}
                                        onClick={() => {
                                            setCurrentReciter(reciter);
                                            setShowReciterList(false);
                                        }}
                                        className={`w-full flex items-center justify-between p-5 rounded-[24px] transition-all border ${currentReciter.identifier === reciter.identifier ? 'bg-emerald-950 text-white shadow-lg' : 'bg-black/5 text-black/70 hover:bg-black/10 border-transparent'}`}
                                    >
                                        <div className="text-left">
                                            <div className="font-extrabold text-base tracking-tight font-serif italic">{reciter.name}</div>
                                            <div className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${currentReciter.identifier === reciter.identifier ? 'text-white/70' : 'text-black/60'}`}>
                                                {reciter.englishName}
                                            </div>
                                        </div>
                                        {currentReciter.identifier === reciter.identifier && (
                                            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center border border-white/10">
                                                <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default MiniPlayer;
