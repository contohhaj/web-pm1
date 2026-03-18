import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../AuthContext';

// WAKAKAKA INI DIA DATABASENYA! Tinggal nambahin di sini kaga usah ribet copas HTML
const daftarAnggota = [
  { id: 1, nama: "Rofi Ilman", jabatan: "Poltar", foto: "/assets/jawa.jpg" },
  { id: 2, nama: "Ale", jabatan: "Danton", foto: "/assets/Ale.jpg" },
  { id: 3, nama: "Ahlan", jabatan: "Member", foto: "/assets/Ahlan.jpg" },
  { id: 4, nama: "Yuqni", jabatan: "Member", foto: "/assets/Yuqni.jpg" },
  { id: 5, nama: "Jagad", jabatan: "Danru", foto: "/assets/Jagad.jpg" },
  { id: 6, nama: "Angga", jabatan: "Member", foto: "/assets/Angga.jpg" },
  { id: 7, nama: "Arfan", jabatan: "Member", foto: "/assets/arfan.jpg" },
  { id: 8, nama: "Aufa", jabatan: "Member", foto: "/assets/Diaz.jpg" },
  { id: 9, nama: "Aunur", jabatan: "Member", foto: "/assets/Opik.jpg" },
  { id: 10, nama: "Azka", jabatan: "Member", foto: "/assets/Azka.jpg" },
  { id: 11, nama: "Daffa", jabatan: "Danru", foto: "/assets/Daffa.jpg" },
  { id: 12, nama: "Fadhil", jabatan: "Member", foto: "/assets/Fadhil.jpg" },
  { id: 13, nama: "David", jabatan: "Member", foto: "/assets/David.jpg" },
  { id: 14, nama: "Eris", jabatan: "Member", foto: "/assets/eris.jpg" },
  { id: 15, nama: "Josep", jabatan: "Member", foto: "/assets/josep.jpg" },
  { id: 16, nama: "Ferdi", jabatan: "Member", foto: "/assets/ferdi.jpg" },
  { id: 17, nama: "Amin", jabatan: "Member", foto: "/assets/amin.jpg" },
  { id: 18, nama: "Hilmi", jabatan: "Member", foto: "/assets/hilmi.jpg" },
  { id: 19, nama: "Alfian", jabatan: "Member", foto: "/assets/alfian.jpg" },
  { id: 20, nama: "Rafi", jabatan: "Member", foto: "/assets/rafi a.jpg" },
  { id: 21, nama: "Rafly", jabatan: "Member", foto: "/assets/rafly.jpg" },
  { id: 22, nama: "Rizky", jabatan: "Member", foto: "/assets/satrio.jpg" },
  { id: 23, nama: "Azmi", jabatan: "Member", foto: "/assets/azmi.jpg" },
  { id: 24, nama: "Rofi Khoirullah", jabatan: "Bendahara", foto: "/assets/ewok.jpg" },
  { id: 25, nama: "Naufal", jabatan: "Member", foto: "/assets/naufal.jpg" },
  { id: 26, nama: "Nawal", jabatan: "Member", foto: "/assets/nawal.jpg" },
  { id: 27, nama: "Panji", jabatan: "Member", foto: "/assets/panji.jpg" },
  { id: 28, nama: "Raihan", jabatan: "Member", foto: "/assets/raihan h.jpg" },
  { id: 29, nama: "Rava", jabatan: "Sekretaris", foto: "/assets/rava.jpg" },
  { id: 30, nama: "Shendy", jabatan: "Member", foto: "/assets/shendy.jpg" },
  { id: 31, nama: "Syahleva", jabatan: "Member", foto: "/assets/syahleva.jpg" },
  { id: 32, nama: "Wisnu", jabatan: "Danru", foto: "/assets/Wisnu.jpg" }
];

const Anggota = () => {
  const { logout } = useContext(AuthContext); // 👈 Ambil fungsi logout
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCard, setActiveCard] = useState(null); // Nyimpen ID foto yang lagi diklik
  const navigate = useNavigate(); // Alat buat pindah halaman

  // SENSOR SCROLL HALAMAN ANGGOTA
  useEffect(() => {
    let isRedirecting = false;
    const handleScroll = () => {
      // Ngecek udah nyentuh bawah belum (Toleransi 100px)
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
      
      if (isBottom && !isRedirecting) {
        // 1. Tandain misi Anggota = SELESAI
        localStorage.setItem('udahScrollAnggota', 'true');
        
        // 2. Cek apakah misi Last Photo udah kelar juga?
        const misi1 = localStorage.getItem('udahScrollAnggota') === 'true';
        const misi2 = localStorage.getItem('udahScrollLastPhoto') === 'true';
        
        // 3. Kalo dua-duanya kelar, Lempar ke Perpisahan!
        if (misi1 && misi2) {
          isRedirecting = true;
          localStorage.removeItem('udahScrollAnggota');
          localStorage.removeItem('udahScrollLastPhoto');
          setTimeout(() => navigate('/perpisahan'), 800);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll); // Bersihin sensor pas pindah
  }, [navigate]);

  // Animasi Muncul Pas Di-scroll (Intersection Observer)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.photo-card').forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = `opacity 0.5s ease ${index * 0.05}s, transform 0.5s ease ${index * 0.05}s`;
      observer.observe(card);
    });

    // Fitur tutup nama kalo klik di luar foto
    const handleClickOutside = (e) => {
      if (!e.target.closest('.photo-card')) setActiveCard(null);
    };
    document.addEventListener('click', handleClickOutside);
    
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <>
      <div className="background-overlay"></div>

     {/* HEADER & MENU SAMPING */}
      <header className="header-menu">
        <button className="menu-btn" onClick={() => setIsMenuOpen(true)}>
          <i className="fas fa-bars"></i>
        </button>
        
        {/* 👈 TOMBOL LOGOUT KITA TARUH DI SINI BIAR MELAYANG DI POJOK! */}
        <button onClick={() => { logout(); navigate('/login'); }} className="nav-login-btn">
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </header>

      <div className={`side-menu-overlay ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(false)}></div>
      
      <nav className={`side-menu ${isMenuOpen ? 'active' : ''}`}>
        <button className="close-menu" onClick={() => setIsMenuOpen(false)}>
          <i className="fas fa-times"></i>
        </button>
        <Link to="/tentang-kami"><i className="fas fa-info-circle"></i> Tentang Kami</Link>
      </nav>

      {/* KONTEN UTAMA */}
      <main className="main-content">
        <h1 className="page-title">Structure of XII PM 1</h1>

        {/* FOTO WALAS (KARTU ATAS) */}
        <div className="top-card-container">
          <div 
            className={`photo-card top-card ${activeCard === 'walas' ? 'muncul-nama' : ''}`} 
            onClick={() => setActiveCard(activeCard === 'walas' ? null : 'walas')}
          >
            <img src="/assets/WALAS.jpg" alt="Hernanda Rizky" />
            <div className="info-bawah">
              <h3 className="nama">Hernanda Rizqi</h3>
              <p className="jabatan">Wali Kelas XII PM 1</p>
            </div>
          </div>
        </div>

        {/* FOTO ANGGOTA KELAS (GRID BAWAH) */}
        <div className="gallery-container">
          {/* Ini keajaiban React, muterin data array jadi tampilan HTML! */}
          {daftarAnggota.map((anggota) => (
            <div 
              key={anggota.id}
              className={`photo-card ${activeCard === anggota.id ? 'muncul-nama' : ''}`}
              onClick={() => setActiveCard(activeCard === anggota.id ? null : anggota.id)}
            >
              <img src={anggota.foto} alt={anggota.nama} loading="lazy" />
              <div className="info-bawah">
                <h3 className="nama">{anggota.nama}</h3>
                <p className="jabatan">{anggota.jabatan}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default Anggota;