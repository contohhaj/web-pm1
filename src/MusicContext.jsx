import React, { createContext, useState, useEffect } from 'react';

// Mantra penjinak satpam Vite
// eslint-disable-next-line react-refresh/only-export-components
export const MusicContext = createContext();

export const MusicProvider = ({ children }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    
    // 👇 CARA BENER BIAR KAGA DIMARAHIN SATPAM REACT:
    // Kita rakit mesinnya dan langsung pasang loop-nya di sini!
    const [audio] = useState(() => {
        const mesinLagu = new Audio('/hindia.mp3');
        mesinLagu.loop = true; // 👈 Langsung di-setting muter terus dari awal
        return mesinLagu;
    });

    useEffect(() => {
        // Obat penawar gaib (Cuma di-pause, kaga dibuang file-nya pas nge-save)
        return () => {
            audio.pause();
        };
    }, [audio]);

    // Fungsi buat Tombol Mute di pojok kanan
    const toggleMusic = () => {
        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            audio.play().catch(e => console.log("Satpam Chrome nahan lagu:", e));
            setIsPlaying(true);
        }
    };

    // Fungsi buat Pancingan pertama kali masuk
    const playMusic = () => {
        audio.play()
            .then(() => setIsPlaying(true))
            .catch(e => console.log("Gagal muter otomatis:", e));
    };

    return (
        <MusicContext.Provider value={{ isPlaying, toggleMusic, playMusic }}>
            {children}
        </MusicContext.Provider>
    );
};