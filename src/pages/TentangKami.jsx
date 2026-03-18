import React from 'react';
import { useNavigate } from 'react-router-dom';

const TentangKami = () => {
  const navigate = useNavigate();

  return (
    <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', minHeight: '100vh', position: 'relative' }}>
      
      {/* TOMBOL KEMBALI */}
      <button className="back-btn-top" onClick={() => navigate(-1)}>
        <i className="fas fa-arrow-left"></i>
      </button>

      <div className="about-container">
        <div className="page-title" style={{ textAlign: 'center', marginTop: '20px' }}>
          <h1 style={{ color: '#ff6b9d' }}>Tentang Kami</h1>
          <p style={{ color: '#ffd700', fontSize: '14px' }}>XII PM 1 for everyone</p>
        </div>

        <section className="welcome-section">
          <div className="group-icon"><i className="fas fa-users"></i></div>
          <h2 className="welcome-title">Selamat Datang!</h2>
          <p className="welcome-text">Kami adalah Kelas XII PM 1, kelas yang berisi siswa-siswa solid, dan terus belajar berkembang.</p>
          <p className="welcome-text">Website ini memuat berbagai fitur seperti informasi kelas, jadwal pelajaran, galeri kegiatan, data anggota kelas, serta media pembelajaran interaktif yang mendukung proses belajar.</p>
        </section>

        <section className="features-grid">
          <div className="feature-card" onClick={() => navigate('/schedules')}>
            <div className="feature-icon" style={{color: '#ff9f43'}}><i className="fas fa-calendar-alt"></i></div>
            <h3 className="feature-title" style={{color: '#ff9f43'}}>Informasi dan jadwal</h3>
            <p>Lihat informasi kelas dan jadwal pelajaran</p>
          </div>
          <div className="feature-card" onClick={() => navigate('/gallery')}>
            <div className="feature-icon" style={{color: '#ff6b9d'}}><i className="fas fa-images"></i></div>
            <h3 className="feature-title" style={{color: '#ff6b9d'}}>Galeri kegiatan</h3>
            <p>Lihat berbagai kegiatan kelas yang telah dilakukan</p>
          </div>
          <div className="feature-card" onClick={() => navigate('/anggota')}>
            <div className="feature-icon" style={{color: '#1dd1a1'}}><i className="fas fa-user-friends"></i></div>
            <h3 className="feature-title" style={{color: '#1dd1a1'}}>Data anggota</h3>
            <p>Lihat informasi lengkap tentang anggota kelas</p>
          </div>
        </section>

        <section className="competencies-section">
          <h3 style={{color: '#ff6b9d', marginBottom: '15px'}}><i className="fas fa-book"></i> Kompetensi:</h3>
          <div className="competency-item"><i className="fas fa-check check-icon"></i><span>Memahami Operasi Mesin Perkakas Manual</span></div>
          <div className="competency-item"><i className="fas fa-check check-icon"></i><span>Menggunakan Teknologi CNC</span></div>
          <div className="competency-item"><i className="fas fa-check check-icon"></i><span>Gambar Teknik & Design (CAD/CAM)</span></div>
          <div className="competency-item"><i className="fas fa-check check-icon"></i><span>Metrologi (Pengukuran Presisi)</span></div>
          </section>
      </div>
    </div> /* <--- GANTI YANG TADINYA </> JADI </div> INI YA */
  );
};

export default TentangKami;