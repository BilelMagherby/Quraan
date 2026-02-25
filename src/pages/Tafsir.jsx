import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Book, ChevronRight, Search, Star, BookOpen, Quote, Info, ChevronDown, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Tafsir = () => {
    const { surahs, quranData } = useApp();
    const [selectedSurah, setSelectedSurah] = useState(1);
    const [tafsirEntries, setTafsirEntries] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const scrollRef = useRef(null);
    const surahInfo = surahs[selectedSurah - 1];

    useEffect(() => {
        const fetchSurahTafsir = async () => {
            setIsLoading(true);
            setError(null);
            try {
                // Fetching the entire Surah's Tafsir (Ibn Kathir - ID 169)
                const response = await fetch(`https://api.quran.com/api/v4/tafsirs/169/by_chapter/${selectedSurah}`);
                const data = await response.json();

                if (data.tafsirs && data.tafsirs.length > 0) {
                    setTafsirEntries(data.tafsirs);
                } else {
                    setError("Tafsir not found for this Surah.");
                }
            } catch (err) {
                setError("Unable to retrieve the divine commentary. Please check your internet connection.");
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSurahTafsir();
    }, [selectedSurah]);

    const handleSurahChange = (e) => {
        setSelectedSurah(parseInt(e.target.value));
        setSearchQuery('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Filter tafsir entries based on search (searching by ayah number)
    const filteredEntries = tafsirEntries.filter(entry => {
        const ayahNum = entry.verse_key.split(':')[1];
        return searchQuery === '' || ayahNum === searchQuery;
    });

    // Helper to get Arabic text for a specific verse from local quranData
    const getVerseText = (verseKey) => {
        const [s, a] = verseKey.split(':').map(Number);
        const verse = quranData.find(v => v.surah === s && v.ayah === a);
        return verse ? verse.text : '';
    };

    return (
        <div className="pb-24 pt-4 px-4 max-w-6xl mx-auto space-y-12">
            {/* 🏰 Majestic Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-4"
            >
                <div className="inline-flex p-6 bg-emerald-950 rounded-[32px] text-islamic-gold mb-4 shadow-2xl rotate-3">
                    <BookOpen className="w-12 h-12" />
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-black font-serif italic tracking-tighter">The Complete <span className="text-emerald-900">Exegesis</span></h1>
                <p className="text-black/50 font-bold uppercase tracking-[0.4em] text-xs">Explore the depths of every Surah</p>
            </motion.div>

            {/* 🧭 Control Hub */}
            <div className="sticky top-24 z-40 px-2">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="manuscript-card p-4 md:p-6 border-black/5 backdrop-blur-3xl bg-[#fdfbf7]/90 flex flex-col md:flex-row gap-4 items-center justify-between shadow-xl"
                >
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="w-12 h-12 rounded-2xl bg-black/5 flex items-center justify-center text-black/40">
                            <List className="w-6 h-6" />
                        </div>
                        <div className="relative flex-1 md:w-80">
                            <select
                                value={selectedSurah}
                                onChange={handleSurahChange}
                                className="w-full appearance-none bg-black/5 border border-black/5 rounded-2xl px-6 py-4 font-serif italic font-bold text-black outline-none focus:ring-4 focus:ring-emerald-950/5 transition-all cursor-pointer"
                            >
                                {surahs.map(s => (
                                    <option key={s.id} value={s.id}>
                                        {s.id}. {s.transliteration} ({s.name})
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-black/20 pointer-events-none" />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-48">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-black/20 w-4 h-4" />
                            <input
                                type="number"
                                placeholder="Jump to Ayah..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-6 py-4 bg-black/5 border border-black/5 rounded-2xl font-bold text-xs outline-none focus:ring-4 focus:ring-emerald-950/5 transition-all text-black"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* 📜 The Great Scroll */}
            <div className="space-y-16">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-40 gap-8">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            className="w-24 h-24 border-8 border-black/5 border-t-emerald-950 rounded-full shadow-inner"
                        />
                        <div className="text-center">
                            <h3 className="text-2xl font-serif italic text-black/60 font-black">Reflecting on Wisdom...</h3>
                            <p className="text-[10px] uppercase font-black tracking-[0.5em] text-black/20 mt-2">Connecting to the divine source</p>
                        </div>
                    </div>
                ) : error ? (
                    <div className="manuscript-card p-20 text-center border-red-500/10">
                        <Info className="w-20 h-20 text-red-500/20 mx-auto mb-8" />
                        <h3 className="text-3xl font-serif italic font-black text-black/80 mb-4">A Veil has Fallen</h3>
                        <p className="text-black/40 font-medium max-w-sm mx-auto leading-relaxed">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="mt-8 px-10 py-4 bg-black text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-950 transition-colors"
                        >
                            Retry Journey
                        </button>
                    </div>
                ) : (
                    <div className="space-y-24">
                        {filteredEntries.map((entry, index) => {
                            const ayahNumber = entry.verse_key.split(':')[1];
                            const flowId = `verse-${ayahNumber}`;

                            return (
                                <motion.div
                                    key={entry.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    id={flowId}
                                    className="relative"
                                >
                                    {/* Verse Number Indicator */}
                                    <div className="absolute -left-4 md:-left-12 top-0 flex flex-col items-center gap-4">
                                        <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-black flex items-center justify-center text-white font-serif italic font-black text-sm md:text-xl shadow-2xl border-4 border-[#fdfbf7]">
                                            {ayahNumber}
                                        </div>
                                        <div className="w-0.5 h-full bg-gradient-to-b from-black/20 via-transparent to-transparent"></div>
                                    </div>

                                    <div className="space-y-8 pl-10 md:pl-8">
                                        {/* Sacred Text Preview */}
                                        <div className="manuscript-card p-8 md:p-14 bg-emerald-950/5 border-emerald-950/10 transition-all hover:bg-emerald-950/10">
                                            <p className="arabic-text text-4xl md:text-6xl text-right leading-[2] text-black/90">
                                                {getVerseText(entry.verse_key)}
                                            </p>
                                        </div>

                                        {/* Commentary Content */}
                                        <div className="manuscript-card p-8 md:p-20 shadow-none border-black/5 hover:border-emerald-950/20 transition-all">
                                            <div className="flex items-center gap-4 mb-12 opacity-80">
                                                <div className="w-10 h-10 rounded-xl bg-emerald-950 flex items-center justify-center text-white">
                                                    <Quote className="w-5 h-5" />
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black">Commentary</span>
                                            </div>

                                            <div
                                                className="prose prose-stone max-w-none text-black/90 font-serif leading-[1.8] text-xl 
                                                selection:bg-emerald-950 selection:text-white
                                                first-letter:text-6xl first-letter:font-black first-letter:mr-4 first-letter:float-left first-letter:text-emerald-950 first-letter:font-serif first-letter:italic"
                                                dangerouslySetInnerHTML={{ __html: entry.text }}
                                            />

                                            <div className="mt-16 pt-10 border-t border-black/5 flex items-center justify-center">
                                                <div className="flex items-center gap-3 text-black/10">
                                                    <Star className="w-3 h-3 fill-current" />
                                                    <div className="w-24 h-px bg-current"></div>
                                                    <span className="text-[8px] font-black uppercase tracking-[0.8em] mx-4">Apostle Wisdom</span>
                                                    <div className="w-24 h-px bg-current"></div>
                                                    <Star className="w-3 h-3 fill-current" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}

                        {/* End of Surah Footer */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="py-32 text-center"
                        >
                            <div className="inline-block p-10 rounded-full border border-black/5 mb-8">
                                <Book className="w-16 h-16 text-black/10" />
                            </div>
                            <h4 className="text-3xl font-serif italic text-black/40 font-black">End of Exegesis for {surahInfo?.transliteration}</h4>
                            <p className="text-[10px] uppercase font-black tracking-[0.4em] text-black/20 mt-4">Journey complete for this chapter</p>

                            <button
                                onClick={() => setSelectedSurah(prev => Math.min(prev + 1, 114))}
                                className="mt-12 group flex items-center gap-4 px-12 py-6 bg-emerald-950 text-white rounded-3xl font-black text-sm uppercase tracking-widest hover:shadow-2xl transition-all mx-auto active:scale-95"
                            >
                                Next Chapter <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </button>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tafsir;
