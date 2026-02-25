import React from 'react';
import { useApp } from '../context/AppContext';
import { Bookmark, Trash2, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Bookmarks = () => {
    const { bookmarks, removeBookmark, surahs } = useApp();

    return (
        <div className="pb-24 pt-12 md:pt-24 px-4 max-w-4xl mx-auto space-y-12 font-sans islamic-pattern">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
            >
                <div className="inline-flex p-5 bg-black/5 rounded-full text-black mb-6 border border-black/10 shadow-lg">
                    <Bookmark className="w-10 h-10" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-black mb-3 font-serif italic">Spiritual Markers</h1>
                <p className="text-black/60 font-medium">Your chosen verses for deep reflection and daily guidance.</p>
            </motion.div>

            {bookmarks.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="manuscript-card p-16 text-center border-black/5"
                >
                    <div className="text-7xl mb-8 opacity-20">📖</div>
                    <h3 className="text-2xl font-black text-black mb-3 font-serif">A Clear Path Awaits</h3>
                    <p className="text-black/40 mb-10 max-w-xs mx-auto font-medium">Begin your journey through the Holy Qur'an and preserve the verses that light your way.</p>
                    <Link to="/">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-4 bg-emerald-950 text-white font-black rounded-2xl shadow-xl transition-all text-sm uppercase tracking-widest"
                        >
                            Explore Surahs
                        </motion.button>
                    </Link>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 gap-6">
                    <AnimatePresence mode="popLayout">
                        {bookmarks.map((bookmark, idx) => (
                            <motion.div
                                key={`${bookmark.surah}-${bookmark.ayah}`}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                                transition={{ duration: 0.3, delay: idx * 0.05 }}
                                className="manuscript-card group p-8 flex flex-col gap-6 relative overflow-hidden border-black/10 transition-all shadow-xl"
                            >
                                <div className="absolute top-0 right-0 w-1.5 h-full bg-black/10"></div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <span className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center text-black font-black text-sm border border-black/10 italic font-serif">
                                            {bookmark.surah}
                                        </span>
                                        <div>
                                            <h4 className="font-extrabold text-lg text-black font-serif italic">
                                                {surahs[bookmark.surah - 1]?.transliteration} <span className="text-black/30 font-medium ml-1">Ayah {bookmark.ayah}</span>
                                            </h4>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => removeBookmark(bookmark)}
                                            className="p-2.5 rounded-xl text-black/30 hover:text-red-600 hover:bg-red-600/5 transition-all"
                                            title="Unmark Verse"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                        <Link
                                            to={`/surah/${bookmark.surah}`}
                                            state={{ scrollToAyah: bookmark.ayah }}
                                            className="p-2.5 rounded-xl text-black/30 hover:text-emerald-950 transition-all"
                                        >
                                            <ArrowRight className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>

                                <p className="arabic-text text-3xl text-right text-black leading-[2.2] font-medium">
                                    {bookmark.text}
                                </p>

                                <div className="pt-4 border-t border-black/5 flex justify-end">
                                    <Link
                                        to={`/surah/${bookmark.surah}`}
                                        state={{ scrollToAyah: bookmark.ayah }}
                                        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-black hover:underline"
                                    >
                                        <BookOpen className="w-4 h-4" /> Return to Surah
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default Bookmarks;
