import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const location = useLocation(); // Ini buat ngecek kita lagi di halaman mana

  // 🔥 1. JIMAT NGILANG: Daftar halaman yang kaga boleh ada menu
  const halamanRahasia = ['/perpisahan', '/kata-kata', '/tentang-kami', '/spotify', '/login'];

  // 🔥 2. Kalo URL-nya cocok sama daftar di atas, menunya lenyap (return null)
  if (halamanRahasia.includes(location.pathname)) {
    return null;
  }

  // Kalo bukan di halaman rahasia, menunya tetep nongol normal
  return (
    <nav className="bottom-nav">
      <Link to="/gallery" className={`nav-item ${location.pathname === '/gallery' ? 'active' : ''}`}>
        <i className="fas fa-images"></i>
        <span>Gallery</span>
      </Link>

      <Link to="/" className={`nav-item home-btn ${location.pathname === '/' ? 'active' : ''}`}>
        <i className="fas fa-home"></i>
      </Link>

      <Link to="/schedules" className={`nav-item ${location.pathname === '/schedules' ? 'active' : ''}`}>
        <i className="fas fa-calendar-alt"></i>
        <span>Schedules</span>
      </Link>
    </nav>
  );
};

export default BottomNav;