import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ value, label, sublabel }) => {
    return (
        <div className="w-full">
            <div className="flex justify-between items-end mb-2">
                <div>
                    <h4 className="font-extrabold text-primary-lake dark:text-cyan-200">{label}</h4>
                    {sublabel && <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{sublabel}</p>}
                </div>
                <span className="text-sm font-bold text-primary-lake dark:text-cyan-200">{Math.round(value)}%</span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-accent-green rounded-full shadow-sm shadow-accent-green/20"
                />
            </div>
        </div>
    );
};

export default ProgressBar;
