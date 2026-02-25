import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { arabicSurahNames } from '../data/surahs';

const SurahCard = ({ surah, index }) => {
    const arabicName = arabicSurahNames[surah.id - 1];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.2, delay: index * 0.01 }}
        >
            <Link to={`/surah/${surah.id}`}>
                <div className="glass-card group relative overflow-hidden p-6 flex items-center justify-between hover:border-islamic-gold/50 transition-all cursor-pointer">
                    {/* Decorative index background */}
                    <div className="absolute -left-2 -bottom-2 text-6xl font-black opacity-[0.03] text-islamic-emerald pointer-events-none font-serif">
                        {surah.id}
                    </div>

                    <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-islamic-emerald/5 dark:bg-white/5 flex items-center justify-center font-black text-islamic-emerald dark:text-islamic-gold border border-islamic-emerald/10 dark:border-white/10 shadow-sm group-hover:bg-islamic-gold group-hover:text-islamic-emerald transition-colors duration-300">
                            {surah.id}
                        </div>
                        <div className="text-left">
                            <h3 className="font-black text-xl text-islamic-emerald dark:text-white group-hover:text-islamic-gold transition-colors font-serif">{surah.transliteration}</h3>
                            <p className="text-[10px] font-black text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-[0.2em]">{surah.type} • {surah.totalAyahs} Ayahs</p>
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="arabic-text text-3xl text-islamic-emerald dark:text-islamic-gold opacity-90 group-hover:scale-110 transition-transform origin-right">
                            {arabicName}
                        </p>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default SurahCard;
