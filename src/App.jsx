import Home from './pages/Home'
import TentangKami from './pages/TentangKami'
import Spotify from './pages/Spotify'
import Anggota from './pages/Anggota' 
import LastPhoto from './pages/LastPhoto'
import Gallery from './pages/Gallery'
import Schedules from './pages/Schedules'
import Perpisahan from './pages/Perpisahan'
import KataKata from './pages/KataKata'
import Login from './pages/Login'
import PrivateRoute from './components/PrivateRoute'

import React, { useContext, useState } from 'react' 
import { Routes, Route, useLocation } from 'react-router-dom' // 👈 Tambahin useLocation
import { MusicContext } from './MusicContext'
import BottomNav from './components/BottomNav'

function App() {
  const { isPlaying, toggleMusic, playMusic } = useContext(MusicContext); 
  
  // 👇 1. Alat pendeteksi lu lagi buka halaman apa
  const location = useLocation(); 

  const [showLoading, setShowLoading] = useState(() => {
    return !sessionStorage.getItem("masukPM1");
  });

  // (Kodingan parasit pancingan lagu udah gua buang bersih di sini!)

  return (
    <>
      {/* LOADING SCREEN MODERN */}
      {showLoading && (
        <div className="modern-loading-screen">
          <div className="loading-content">
            <img src="/assets/PM1.jpg" alt="Logo PM 1" className="loading-logo" />
            <div className="modern-spinner"></div>
            <p className="loading-text">Sabar</p>
            
            <button 
              onClick={() => {
                playMusic(); // Nyalain lagu!
                setShowLoading(false); 
                sessionStorage.setItem("masukPM1", "true"); 
              }}
              style={{
                marginTop: '25px', padding: '12px 30px', borderRadius: '25px',
                background: '#ffd700', color: '#000', fontWeight: 'bold', fontSize: '16px',
                border: 'none', cursor: 'pointer', boxShadow: '0 0 15px rgba(255,215,0,0.6)',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              Gasken
            </button>
          </div>
        </div>
      )}

      {/* 👇 2. TOMBOL MUTE GLOBAL (DIUMPETIN PAS BUKA SPOTIFY) 👇 */}
      {location.pathname !== '/spotify' && (
        <div className="mute-btn-container" style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 9999 }}>
          <button onClick={toggleMusic} className="mute-btn">
            <i className={isPlaying ? "fas fa-volume-up" : "fas fa-volume-mute"} style={{ color: isPlaying ? 'white' : '#ff4757' }}></i>
          </button>
        </div>
      )}

      {/* RUTE HALAMAN */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tentang-kami" element={<TentangKami />} />
        <Route path="/spotify" element={<Spotify />} /> 

        {/* Halaman RAHASIA */}
        <Route path="/anggota" element={<PrivateRoute><Anggota /></PrivateRoute>} />
        <Route path="/gallery" element={<PrivateRoute><Gallery /></PrivateRoute>} />
        <Route path="/schedules" element={<PrivateRoute><Schedules /></PrivateRoute>} />
        <Route path="/last-photo" element={<PrivateRoute><LastPhoto /></PrivateRoute>} />
        <Route path="/perpisahan" element={<PrivateRoute><Perpisahan /></PrivateRoute>} />
        <Route path="/kata-kata" element={<PrivateRoute><KataKata /></PrivateRoute>} />
      </Routes>

      <BottomNav />
    </>
  )
}

export default App