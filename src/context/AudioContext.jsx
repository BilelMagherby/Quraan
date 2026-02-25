import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from './AppContext';

const AudioContext = createContext();

export const AudioProvider = ({ children }) => {
    const { quranData, surahs } = useApp();
    const navigate = useNavigate();
    const [reciters, setReciters] = useState([]);
    const [currentReciter, setCurrentReciter] = useState(() => {
        const saved = localStorage.getItem('ramadan_audio_reciter');
        try {
            return saved ? JSON.parse(saved) : { identifier: 'ar.alafasy', name: 'Mishary Rashid Alafasy' };
        } catch (e) {
            return { identifier: 'ar.alafasy', name: 'Mishary Rashid Alafasy' };
        }
    });

    const [currentAudio, setCurrentAudio] = useState(null); // { surah, ayah }
    const [isPlaying, setIsPlaying] = useState(false);
    const [audioProgress, setAudioProgress] = useState(0);
    const [playbackSpeed, setPlaybackSpeed] = useState(1);
    const [duration, setDuration] = useState(0);

    const audioRef = useRef(new Audio());
    // Removed crossOrigin setting to avoid CORS preflight blocks for simple playback

    // Fetch reciters
    useEffect(() => {
        const fetchReciters = async () => {
            try {
                const response = await fetch('https://api.alquran.cloud/v1/edition?format=audio&language=ar');
                const data = await response.json();
                if (data.code === 200) {
                    setReciters(data.data);
                }
            } catch (error) {
                console.error('Error fetching reciters:', error);
            }
        };
        fetchReciters();
    }, []);

    // Save reciter preference
    useEffect(() => {
        localStorage.setItem('ramadan_audio_reciter', JSON.stringify(currentReciter));
    }, [currentReciter]);

    // Audio Event Listeners
    useEffect(() => {
        const audio = audioRef.current;

        const updateProgress = () => {
            if (audio.duration) {
                setAudioProgress((audio.currentTime / audio.duration) * 100);
            }
        };

        const onEnded = () => {
            playNextAyah();
        };

        const onLoadedMetadata = () => {
            setDuration(audio.duration);
        };

        const onError = (e) => {
            console.error("Audio error event:", e);
            setIsPlaying(false);
        };

        audio.addEventListener('timeupdate', updateProgress);
        audio.addEventListener('ended', onEnded);
        audio.addEventListener('loadedmetadata', onLoadedMetadata);
        audio.addEventListener('error', onError);

        return () => {
            audio.removeEventListener('timeupdate', updateProgress);
            audio.removeEventListener('ended', onEnded);
            audio.removeEventListener('loadedmetadata', onLoadedMetadata);
            audio.removeEventListener('error', onError);
        };
    }, [currentAudio, currentReciter]);

    useEffect(() => {
        audioRef.current.playbackRate = playbackSpeed;
    }, [playbackSpeed]);

    const playAyah = (surahId, ayahNumber) => {
        console.log(`Attempting to play Surah ${surahId}, Ayah ${ayahNumber}`);
        const surahIndex = surahId - 1;
        if (surahIndex < 0 || surahIndex >= 114) {
            console.error("Invalid surah index:", surahIndex);
            return;
        }

        const currentSurahObj = surahs[surahIndex];
        if (!currentSurahObj || ayahNumber > currentSurahObj.totalAyahs) {
            console.error("Invalid ayah number or surah metadata missing");
            return;
        }

        const isNewSurah = currentAudio?.surah !== surahId;
        const reciterId = currentReciter?.identifier || 'ar.alafasy';

        // More robust global ayah number calculation
        let globalAyahNumber = 0;
        for (let i = 0; i < surahIndex; i++) {
            globalAyahNumber += surahs[i].totalAyahs;
        }
        globalAyahNumber += ayahNumber;

        const audioUrl = `https://cdn.islamic.network/quran/audio/128/${reciterId}/${globalAyahNumber}.mp3`;
        console.log("Audio URL Request:", audioUrl);

        if (currentAudio?.surah === surahId && currentAudio?.ayah === ayahNumber) {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                audioRef.current.play()
                    .then(() => setIsPlaying(true))
                    .catch(e => console.error("Resume failed:", e));
            }
        } else {
            // Reset and load new source
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            audioRef.current.src = audioUrl;
            audioRef.current.load();

            audioRef.current.play()
                .then(() => {
                    console.log("Playback started successfully");
                    setIsPlaying(true);
                })
                .catch(e => {
                    console.error(`Playback failed for ${audioUrl}:`, e);
                    setIsPlaying(false);
                    // Try 64kbps as fallback if 128 fails
                    if (audioUrl.includes('/128/')) {
                        console.log("Retrying with 64kbps...");
                        const fallbackUrl = audioUrl.replace('/128/', '/64/');
                        audioRef.current.src = fallbackUrl;
                        audioRef.current.play()
                            .then(() => {
                                console.log("Fallback 64kbps playback started successfully");
                                setIsPlaying(true);
                            })
                            .catch(err => console.error("Fallback failed too:", err));
                    }
                });

            setCurrentAudio({ surah: surahId, ayah: ayahNumber });

            const scroll = () => {
                const element = document.getElementById(`ayah-${ayahNumber}`);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            };

            if (isNewSurah && window.location.pathname !== `/surah/${surahId}`) {
                navigate(`/surah/${surahId}`);
                setTimeout(scroll, 1000);
            } else {
                scroll();
            }
        }
    };

    const playNextAyah = () => {
        if (!currentAudio) return;

        const currentSurahObj = surahs[currentAudio.surah - 1];
        if (currentAudio.ayah < currentSurahObj.totalAyahs) {
            playAyah(currentAudio.surah, currentAudio.ayah + 1);
        } else if (currentAudio.surah < 114) {
            playAyah(currentAudio.surah + 1, 1);
        } else {
            setIsPlaying(false);
            setCurrentAudio(null);
        }
    };

    const playPreviousAyah = () => {
        if (!currentAudio) return;

        if (currentAudio.ayah > 1) {
            playAyah(currentAudio.surah, currentAudio.ayah - 1);
        } else if (currentAudio.surah > 1) {
            const prevSurahObj = surahs[currentAudio.surah - 2];
            playAyah(currentAudio.surah - 1, prevSurahObj.totalAyahs);
        }
    };

    const togglePlay = () => {
        if (!currentAudio && surahs.length > 0) {
            playAyah(1, 1);
            return;
        }

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play()
                .then(() => setIsPlaying(true))
                .catch(e => {
                    console.error("Toggle play failed:", e);
                    setIsPlaying(false);
                });
        }
    };

    const seek = (percent) => {
        if (audioRef.current.duration) {
            audioRef.current.currentTime = (percent / 100) * audioRef.current.duration;
        }
    };

    return (
        <AudioContext.Provider value={{
            reciters,
            currentReciter,
            setCurrentReciter,
            currentAudio,
            isPlaying,
            audioProgress,
            duration,
            playbackSpeed,
            setPlaybackSpeed,
            playAyah,
            playNextAyah,
            playPreviousAyah,
            togglePlay,
            seek
        }}>
            {children}
        </AudioContext.Provider>
    );
};

export const useAudio = () => useContext(AudioContext);
