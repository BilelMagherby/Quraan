import React, { createContext, useContext, useState, useEffect } from 'react';
import quranData from '../data/quran.json';
import { surahs } from '../data/surahs';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [darkMode] = useState(true);

    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);

    const [fontSize, setFontSize] = useState(() => {
        const saved = localStorage.getItem('ramadan-quran-font-size');
        return saved ? parseInt(saved) : 24;
    });

    const [bookmarks, setBookmarks] = useState(() => {
        const saved = localStorage.getItem('ramadan-quran-bookmarks');
        return saved ? JSON.parse(saved) : [];
    });

    const [readingProgress, setReadingProgress] = useState(() => {
        const saved = localStorage.getItem('ramadan_last_read');
        return saved ? JSON.parse(saved) : { surah: 1, ayah: 1, completedAyahs: [] };
    });

    const [dailyAyah, setDailyAyah] = useState(null);

    useEffect(() => {
        localStorage.setItem('ramadan-quran-font-size', fontSize.toString());
    }, [fontSize]);

    useEffect(() => {
        localStorage.setItem('ramadan-quran-bookmarks', JSON.stringify(bookmarks));
    }, [bookmarks]);

    useEffect(() => {
        localStorage.setItem('ramadan_last_read', JSON.stringify(readingProgress));
    }, [readingProgress]);

    // Daily Ayah Generator (based on day of Ramadan or random)
    useEffect(() => {
        const generateDailyAyah = () => {
            const randomIndex = Math.floor(Math.random() * quranData.length);
            setDailyAyah(quranData[randomIndex]);
        };
        generateDailyAyah();
    }, []);

    const toggleDarkMode = () => { }; // Disabled

    const addBookmark = (ayah) => {
        if (!bookmarks.find(b => b.surah === ayah.surah && b.ayah === ayah.ayah)) {
            setBookmarks([...bookmarks, ayah]);
        }
    };

    const removeBookmark = (ayah) => {
        setBookmarks(bookmarks.filter(b => !(b.surah === ayah.surah && b.ayah === ayah.ayah)));
    };

    const updateProgress = (surah, ayah) => {
        setReadingProgress((prev) => {
            const ayahKey = `${surah}:${ayah}`;
            const completedAyahs = prev.completedAyahs.includes(ayahKey)
                ? prev.completedAyahs
                : [...prev.completedAyahs, ayahKey];

            return {
                ...prev,
                surah,
                ayah,
                completedAyahs,
                timestamp: new Date().toISOString()
            };
        });
    };

    const getSurahData = (surahId) => {
        return quranData.filter(a => a.surah === surahId);
    };

    const totalAyahsCount = 6236;

    const calculateLinearProgress = () => {
        let globalIndex = 0;
        for (let i = 0; i < readingProgress.surah - 1; i++) {
            globalIndex += surahs[i].totalAyahs;
        }
        globalIndex += readingProgress.ayah;
        return Math.min((globalIndex / totalAyahsCount) * 100, 100);
    };

    const progressPercentage = calculateLinearProgress();

    return (
        <AppContext.Provider value={{
            darkMode, toggleDarkMode,
            fontSize, setFontSize,
            bookmarks, addBookmark, removeBookmark,
            readingProgress, updateProgress, progressPercentage,
            dailyAyah,
            quranData,
            surahs,
            getSurahData
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
