import React, { useEffect } from 'react';

// DATABASE JADWAL PIKET (Biar kodingan bersih, datanya ditaruh di sini)
const jadwalPiket = [
  { 
    hari: "Senin", 
    anggota: ["Wisnu", "Azmi", "Ferdi", "Yuqni", "Amin", "Candra"] 
  },
  { 
    hari: "Selasa", 
    anggota: ["Alesandro", "David", "Raka", "Rofi Khoirullah", "Josep", "Rizky"] 
  },
  { 
    hari: "Rabu", 
    anggota: ["Diaz", "Aunur Rofiq", "Raihan", "Azka", "Jagad", "Rava Abid"] 
  },
  { 
    hari: "Kamis", 
    anggota: ["Syahleva", "Fadhil", "Panji", "Nawal", "Arfan", "Bian", "Rafly"] 
  },
  { 
    hari: "Jumat", 
    anggota: ["Angga", "Shendy", "Hilmy", "Rofi Ilman", "Eris", "Daffa", "Alfian"] 
  }
];

const Schedules = () => {

  // Efek Animasi Muncul dari Bawah (Sama kayak halaman lain)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.org-box, .schedule-card').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }, []);

  return (
    <>
      <div className="background-overlay"></div>
      
      <div className="container" style={{ paddingBottom: '100px' }}>
        
        {/* ==================== STRUKTUR ORGANISASI ==================== */}
        <div className="structure-section">
          <h1 className="structure-title">
            <span>Structure</span> & Schedule
          </h1>
    
          <div className="org-chart">
            {/* Level 1: Walas */}
            <div className="org-level">
              <div className="org-box">
                <h4>Wali Kelas</h4>
                <p>Hernanda Rizqi Amalia Rahayu</p>
              </div>
            </div>
    
            <div className="connector"></div>
    
            {/* Level 2: Danton & Poltar */}
            <div className="org-level">
              <div className="org-box">
                <h4>Danton</h4>
                <p>Alesandro</p>
              </div>
              <div className="org-box">
                <h4>Poltar</h4>
                <p>Rofi Ilman</p>
              </div>
            </div>
    
            <div className="connector"></div>
    
            {/* Level 3: Sekretaris & Bendahara */}
            <div className="org-level">
              <div className="org-box">
                <h4>Sekretaris</h4>
                <p>Rava Abid</p>
              </div>
              <div className="org-box">
                <h4>Bendahara</h4>
                <p>Rofi Khoirullah</p>
              </div>
            </div>
          </div> 
        </div> 

        {/* ==================== JADWAL PIKET ==================== */}
        <div className="schedule-section">
          <h2 className="schedule-title">Jadwal Piket</h2>
    
          <div className="schedule-grid">
            {/* Muterin Database Jadwal Piket Otomatis! */}
            {jadwalPiket.map((jadwal, index) => (
              <div className="schedule-card" key={index}>
                <h4>{jadwal.hari}</h4>
                <ul>
                  {jadwal.anggota.map((nama, idx) => (
                    <li key={idx}>{nama}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
};

export default Schedules;