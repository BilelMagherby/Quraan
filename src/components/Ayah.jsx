import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, Bookmark, BookmarkCheck, Copy } from 'lucide-react';

const Ayah = ({ ayah, isBookmarked, isHighlighted, index }) => {
    const { addBookmark, removeBookmark, fontSize, updateProgress, readingProgress } = useApp();
    const { currentAudio, isPlaying, playAyah } = useAudio();

    const isCurrentPlaying = currentAudio?.surah === ayah.surah && currentAudio?.ayah === ayah.ayah;

    const handleCopy = () => {
        navigator.clipboard.writeText(ayah.text);
    };

    const toggleBookmark = () => {
        if (isBookmarked) {
            removeBookmark(ayah);
        } else {
            addBookmark(ayah);
        }
    };

    return (
        <motion.div
            id={`ayah-${ayah.ayah}`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ delay: index * 0.05 }}
            onViewportEnter={() => updateProgress(ayah.surah, ayah.ayah)}
            className={`group relative border-b border-islamic-emerald/10 dark:border-white/5 py-10 first:pt-4 last:border-b-0 transition-all duration-700 manuscript-card -mx-6 px-10 ${isHighlighted || (isCurrentPlaying && isPlaying)
                ? 'border-l-4 border-islamic-emerald bg-islamic-gold/5'
                : 'hover:bg-islamic-emerald/[0.03] dark:hover:bg-white/[0.02]'
                }`}
        >
            <div className="flex flex-col gap-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black border transition-colors ${isCurrentPlaying && isPlaying ? 'bg-islamic-emerald border-islamic-emerald text-white' : 'bg-islamic-emerald/5 text-islamic-emerald border-islamic-emerald/10'}`}>
                            {ayah.ayah}
                        </div>
                        {isCurrentPlaying && isPlaying && (
                            <div className="flex gap-0.5 h-3.5 items-end">
                                {[1, 2, 3].map(i => (
                                    <motion.div
                                        key={i}
                                        animate={{ height: ["5px", "14px", "7px", "12px", "5px"] }}
                                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                                        className="w-1 bg-islamic-gold rounded-full shadow-sm shadow-islamic-gold/30"
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateProgress(ayah.surah, ayah.ayah)}
                            className={`p-2.5 rounded-xl transition-all shadow-md ${readingProgress.surah === ayah.surah && readingProgress.ayah === ayah.ayah ? 'bg-islamic-emerald text-white shadow-xl' : 'bg-islamic-emerald/5 text-islamic-emerald border-islamic-emerald/10 hover:bg-islamic-emerald/10'}`}
                            title="Register Progress (Mark as last read)"
                        >
                            <BookmarkCheck className="w-4 h-4" />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => playAyah(ayah.surah, ayah.ayah)}
                            className={`p-2.5 rounded-xl transition-all shadow-md ${isCurrentPlaying && isPlaying ? 'bg-islamic-emerald text-white' : 'bg-islamic-emerald/5 text-islamic-emerald border-islamic-emerald/10 hover:bg-islamic-emerald/10'}`}
                            title={isCurrentPlaying && isPlaying ? "Pause Audio" : "Play Audio"}
                        >
                            {isCurrentPlaying && isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                        </motion.button>
                        <button
                            onClick={handleCopy}
                            className="p-2.5 rounded-xl transition-all shadow-sm bg-islamic-emerald/5 text-islamic-emerald border border-islamic-emerald/20 hover:bg-islamic-emerald/10"
                            title="Copy Ayah"
                        >
                            <Copy className="w-4 h-4" />
                        </button>
                        <button
                            onClick={toggleBookmark}
                            className={`p-2.5 rounded-xl border transition-all shadow-sm ${isBookmarked ? 'border-islamic-emerald text-islamic-emerald bg-islamic-emerald/5 shadow-md' : 'border-islamic-emerald/10 text-islamic-emerald/40 hover:bg-islamic-emerald/5'}`}
                            title={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
                        >
                            {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                <p
                    className={`arabic-text text-right leading-[2.5] transition-colors duration-500 ${isCurrentPlaying && isPlaying ? 'text-islamic-emerald drop-shadow-sm' : 'text-black'}`}
                    style={{ fontSize: `${fontSize}px` }}
                >
                    {ayah.text}
                </p>
            </div>
        </motion.div>
    );
};

export default Ayah;
