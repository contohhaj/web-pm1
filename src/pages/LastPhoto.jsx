import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// DATABASE FOTO BUKBER (Otomatis nyetak ke layar)
const daftarFotoBukber = [
  { id: 1, nama: "Ahlan", foto: "/assest 2/ahlan2.jpg" },
  { id: 2, nama: "Ale", foto: "/assest 2/ale2.jpg" },
  { id: 3, nama: "Yuqni", foto: "/assest 2/yuqni2.jpg" },
  { id: 4, nama: "Jagad", foto: "/assest 2/jagad2.jpg" },
  { id: 5, nama: "Angga", foto: "/assest 2/angga2.jpg" },
  { id: 6, nama: "Arfan", foto: "/assest 2/arfan2.jpg" },
  { id: 7, nama: "Diaz", foto: "/assest 2/diaz2.jpg" },
  { id: 8, nama: "Opik", foto: "/assest 2/opik2.jpg" },
  { id: 9, nama: "Azka", foto: "/assest 2/azka2.jpg" },
  { id: 10, nama: "Daffa", foto: "/assest 2/daffa2.jpg" },
  { id: 11, nama: "Fadhil", foto: "/assest 2/fadhil2.jpg" },
  { id: 12, nama: "David", foto: "/assest 2/david2.jpg" },
  { id: 13, nama: "Eris", foto: "/assest 2/eris2.jpg" },
  { id: 14, nama: "Josep", foto: "/assest 2/josep2.jpg" },
  { id: 15, nama: "Ferdi", foto: "/assest 2/ferdi2.jpg" },
  { id: 16, nama: "Amin", foto: "/assest 2/amin2.jpg" },
  { id: 17, nama: "Alfian", foto: "/assest 2/alfian2.jpg" },
  { id: 18, nama: "Satrio", foto: "/assest 2/satrio2.jpg" },
  { id: 19, nama: "Azmi", foto: "/assest 2/azmi2.jpg" },
  { id: 20, nama: "Hilmi", foto: "/assest 2/hilmi2.jpg" },
  { id: 21, nama: "Rafi", foto: "/assest 2/rafi2.jpg" },
  { id: 22, nama: "Rafly", foto: "/assest 2/rafly2.jpg" },
  { id: 23, nama: "Rofi Khoirullah", foto: "/assest 2/ewok2.jpg" },
  { id: 24, nama: "Naufal", foto: "/assest 2/naufal2.jpg" },
  { id: 25, nama: "Nawal", foto: "/assest 2/nawal2.jpg" },
  { id: 26, nama: "Panji", foto: "/assest 2/panji2.jpg" },
  { id: 27, nama: "Raihan", foto: "/assest 2/raihan2.jpg" },
  { id: 28, nama: "Rava", foto: "/assest 2/rava2.jpg" },
  { id: 29, nama: "Rofi Ilman", foto: "/assest 2/jawa2.jpg" },
  { id: 30, nama: "Shendy", foto: "/assest 2/shendy2.jpg" },
  { id: 31, nama: "Syahleva", foto: "/assest 2/syahleva2.jpg" },
  { id: 32, nama: "Wisnu", foto: "/assest 2/wisnu2.jpg" }
];

const LastPhoto = () => {
  const [activeCard, setActiveCard] = useState(null);
  const navigate = useNavigate(); // Alat buat pindah halaman

  // SENSOR SCROLL HALAMAN BUKBER
  useEffect(() => {
    let isRedirecting = false;
    const handleScroll = () => {
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
      
      if (isBottom && !isRedirecting) {
        // 1. Tandain misi Last Photo = SELESAI (Ini bedanya)
        localStorage.setItem('udahScrollLastPhoto', 'true');
        
        // 2. Cek apakah misi Anggota udah kelar juga?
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
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navigate]);

  useEffect(() => {
    // Animasi Muncul Pas Di-scroll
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

    // Fitur klik di luar foto buat nutup nama
    const handleClickOutside = (e) => {
      if (!e.target.closest('.photo-card')) setActiveCard(null);
    };
    document.addEventListener('click', handleClickOutside);
    
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <>
      <div className="background-overlay"></div>

      <main className="main-content">
        <h1 className="page-title">Bedua</h1>

        {/* BANNER SPOTIFY */}
        <Link to="/spotify" className="spotify-banner">
          <i className="fab fa-spotify"></i>
          <div className="spotify-text">
            <h3>Dengerin Playlist Kelas</h3>
            <p>Klik buat dengerin lagu favorit kita!</p>
          </div>
          <i className="fas fa-play-circle play-icon"></i>
        </Link>

        {/* GRID FOTO BUKBER */}
        <div className="gallery-container">
          {daftarFotoBukber.map((anggota) => (
            <div 
              key={anggota.id}
              className={`photo-card ${activeCard === anggota.id ? 'muncul-nama' : ''}`}
              onClick={() => setActiveCard(activeCard === anggota.id ? null : anggota.id)}
            >
              <img src={anggota.foto} alt={anggota.nama} loading="lazy" />
              <div className="info-bawah">
                <h3 className="nama">{anggota.nama}</h3>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default LastPhoto;