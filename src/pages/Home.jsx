import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  // Logika Loading Screen (Sama kayak sessionStorage lu kemaren)
  const [isLoading, setIsLoading] = useState(
    sessionStorage.getItem('udahLoadingTabIni') !== 'true'
  );

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        sessionStorage.setItem('udahLoadingTabIni', 'true');
      }, 2500); // Tampil 2.5 detik
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  return (
    <>
      {/* 1. LOADING SCREEN */}
      {isLoading && (
        <div id="loading-screen" style={{ transition: 'opacity 0.8s ease' }}>
          <img src="/assets/PM1.jpg" alt="Logo Kelas" className="loading-logo-lurus" />
          <h2 className="loading-text">Sabar Aja</h2>
          <div className="loading-bar-container">
            <div className="loading-bar"></div>
          </div>
        </div>
      )}

      {/* 2. BACKGROUND OVERLAY */}
      <div className="background-overlay"></div>

      {/* 3. KONTEN UTAMA */}
      <div className="container">
        <header className="header">
          <h1>Teknik Engineering 1</h1>
          <p>SMK GLOBAL MULIA</p>
        </header>

        <div className="welcome-card">
          <img src="/assets/pp welcome.jpeg" alt="Class Photo" />
          <div className="welcome-overlay">
            <h2>WELCOME</h2>
            <p>EVERYONE</p>
          </div>
        </div>

        <div className="link-grid">
          {/* Link ke luar (IG) pake tag <a> biasa */}
          <a href="https://instagram.com/xii.engineering1_" target="_blank" rel="noreferrer" className="link-card">
            <i className="fab fa-instagram"></i>
            <h3>Instagram Kami</h3>
            <span>Kunjungi &rarr;</span>
          </a>

          {/* Link ke dalem web lu pake <Link> */}
          <Link to="/anggota" className="link-card">
            <i className="fas fa-user"></i>
            <h3>Anggota Kelas</h3>
            <span>Lihat &rarr;</span>
          </Link>

          <a href="https://tiktok.com/@pemesinansatoe" target="_blank" rel="noreferrer" className="link-card">
            <i className="fab fa-tiktok"></i>
            <h3>Tiktok Kami</h3>
            <span>Kunjungi &rarr;</span>
          </a>

          <Link to="/last-photo" className="link-card">
            <i className="fas fa-user-friends"></i>
            <h3>Poto Bukber</h3>
            <span>Lihat &rarr;</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Home;