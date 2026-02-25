import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Book,
    Bookmark,
    Home as HomeIcon,
    Search,
    Moon,
    Globe
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

const Navbar = () => {
    const { toggleDarkMode } = useApp();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { path: '/', label: 'Home', icon: HomeIcon },
        { path: '/tafsir', label: 'Tafsir', icon: Book },
        { path: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-4 md:px-8 py-4 ${scrolled ? 'top-2' : 'top-0'
                }`}
        >
            <div className={`max-w-7xl mx-auto transition-all duration-500 ${scrolled ? 'scale-[0.98]' : 'scale-100'
                }`}>
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="relative overflow-visible px-6 py-3 flex items-center justify-between rounded-[32px] border border-white/10 transition-all duration-500 shadow-2xl bg-emerald-900/90 dark:bg-emerald-950/95 backdrop-blur-2xl"
                >
                    {/* 2. Left Section – Logo */}
                    <Link to="/" className="flex items-center gap-3 group shrink-0">
                        <div className="relative">
                            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-islamic-gold to-amber-600 transition-all duration-700 flex items-center justify-center shadow-lg transform group-hover:rotate-[360deg]">
                                <Moon className="text-emerald-950 w-6 h-6 fill-current -rotate-12" />
                                <Book className="absolute text-emerald-950 w-3 h-3 translate-y-1 translate-x-1" />
                            </div>
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute inset-0 rounded-2xl blur-lg -z-10 bg-islamic-gold"
                            />
                        </div>
                        <div className="hidden lg:flex flex-col -space-y-1">
                            <span className="font-serif italic font-black text-xl tracking-tighter transition-colors text-islamic-gold">
                                Quran Light
                            </span>
                            <span className="text-[9px] uppercase tracking-[0.4em] text-white/40 font-bold">The Divine Guide</span>
                        </div>
                    </Link>

                    {/* 3. Center Section – Main Navigation Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {navItems.map((item, idx) => (
                            <Link
                                key={idx}
                                to={item.path}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 group ${location.pathname === item.path
                                    ? 'text-white bg-white/10'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <item.icon className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </div>

                    {/* 5. Right Section – Utility Features */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Search Utility */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all"
                            aria-label="Search"
                        >
                            <Search className="w-4.5 h-4.5" />
                        </motion.button>

                        {/* Language Switcher */}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="hidden sm:flex p-2.5 rounded-xl bg-white/5 border border-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all items-center gap-2"
                        >
                            <Globe className="w-4.5 h-4.5" />
                            <span className="text-[10px] font-black tracking-tighter">EN</span>
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </nav>
    );
};

export default Navbar;
