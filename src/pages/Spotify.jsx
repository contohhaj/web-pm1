import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MusicContext } from '../MusicContext'; // 👈 Kabel Sensor Otomatis

// 👇 DAFTAR LAGU DENGAN ID BARU LU YANG UDAH BENER!
const daftarLagu = [
  { judul: "Janji Setia", artis: "Tiara Andini", id: "1AoBdDIOp6RFjAbzcPbWi8" }, 
  { judul: "Dia Masa Lalumu...", artis: "Vionita", id: "2sD709AK9zRN6SKUmDhGEa" }, 
  { judul: "Cinta Jangan Sembunyi", artis: "Seventeen", id: "2iE5HPk4aVALAqU5pQNhto" },
  { judul: "When I Was Your Man", artis: "Bruno Mars", id: "0nJW01T7XtvILxQgC5J7Wh" }, 
  { judul: "Bohongi Hati", artis: "Mahalini", id: "6gARWk9hXgTUImaKUsTu6w" },
  { judul: "About You", artis: "The 1975", id: "1fDFHXcykq4iw8Gg7s5hG9" },
  { judul: "Jangan Lupakan Aku", artis: "Andmesh", id: "4Sos8g3i1eKN6jjC4uCvPp" },
  { judul: "Nobody Gets Me", artis: "SZA", id: "5Y35SjAfXjjG0sFQ3KOxmm" },
  { judul: "Percayalah", artis: "Afgan, Raisa", id: "71ffTsV63O9RsoWJ1iJOet" },
  { judul: "Tanpa Cinta", artis: "Yovie & Nuno", id: "0qjuyXWrksQxIRntqz9ZJV" }
];

const Spotify = () => {
  const navigate = useNavigate();
  const defaultPlaylistId = "1NhGcXz4GY8sSbV14zmLaw"; 

  // 👇 Panggil remote lagu dari App.jsx
  const { isPlaying, toggleMusic } = useContext(MusicContext);

  // 👇 SENSOR OTOMATIS: Matiin lagu Hindia pas masuk halaman Spotify!
  useEffect(() => {
    if (isPlaying) {
      toggleMusic(); // Otomatis mencet tombol mute
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ background: 'linear-gradient(180deg, #121212 0%, #000000 100%)', minHeight: '100vh', color: 'white' }}>
      
      {/* Header Hijau */}
      <div style={{ background: 'linear-gradient(180deg, #1DB954 0%, #1ed760 100%)', padding: '15px', textAlign: 'center', fontWeight: 'bold' }}>
        <i className="fab fa-spotify"></i> Spotify
      </div>

      <div className="spotify-page-container">
        <button className="back-btn-top" style={{ position: 'relative', left: '0', top: '0', marginBottom: '20px' }} onClick={() => navigate(-1)}>
          <i className="fas fa-arrow-left"></i>
        </button>

        <img src="/assets/BANNER SPOTIFY.jpg" alt="Banner" className="banner-image" />
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Playlist XII PM 1</h2>

        {/* 1. KOTAK PLAYLIST UTAMA (Pake alamat resmi Spotify) */}
        <iframe 
          style={{ borderRadius: '12px', border: 'none', marginBottom: '40px' }}
          src={`https://open.spotify.com/embed/playlist/${defaultPlaylistId}?utm_source=generator&theme=0`} 
          width="100%" 
          height="352" 
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
          loading="lazy"
        ></iframe>

        {/* 2. DAFTAR LAGU KOTAK KECIL (Pake alamat resmi Spotify) */}
        <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '10px', marginBottom: '20px' }}>
          Daftar Lagu Favorit
        </h3>
        
        <div className="song-list">
          {daftarLagu.map((lagu, index) => (
            <div key={index} style={{ marginBottom: '15px' }}>
              <iframe 
                style={{ borderRadius: '12px', border: 'none' }} 
                src={`https://open.spotify.com/embed/track/${lagu.id}?utm_source=generator&theme=0`} 
                width="100%" 
                height="152" 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
              ></iframe>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Spotify;