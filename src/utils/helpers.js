export const calculateProgress = (completedAyahs, totalAyahs = 6236) => {
    return (completedAyahs / totalAyahs) * 100;
};

export const getJuzFromAyah = (surah, ayah) => {
    // This is a complex mapping, for now we estimate or leave it to static mapping if needed
    // A real mapping would need a lookup table.
    return Math.ceil((surah * 10) / 30); // Placeholder
};

export const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
};
