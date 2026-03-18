import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const slideData = [
  { img: "/assets/WALAS.jpg", caption: "Ibu Hernanda Rizqi Amalia Rahayu" },
  { img: "/assets/poto guru 2.jpg", caption: "with abi" },
  { img: "/assets/poto guru1.jpg", caption: "with mis shofa" },
  { img: "/assets/poto guru3.jpg", caption: "with mister agung" },
  { img: "/assets/poto guru 4.jpg", caption: "with babeh" }
];

const Perpisahan = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slideData.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slideData.length) % slideData.length);

  return (
    <div className="perpisahan-container">
      <div className="header-walas">
        <h2><i className="fas fa-chalkboard-teacher"></i> Walas PM 1</h2>
        <p>Dari kelas 10 - 12</p>
      </div>

      <div className="walas-slider">
        <div className="walas-slides" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {slideData.map((slide, index) => (
            <div className="walas-slide" key={index}>
              <img src={slide.img} alt={`Guru ${index + 1}`} />
              <div className="walas-caption">{slide.caption}</div>
            </div>
          ))}
        </div>
        <button className="btn-nav btn-prev" onClick={prevSlide}><i className="fas fa-chevron-left"></i></button>
        <button className="btn-nav btn-next" onClick={nextSlide}><i className="fas fa-chevron-right"></i></button>
      </div>

      <Link to="/kata-kata" className="btn-lanjut">
        BACA PESAN TERAKHIR <i className="fas fa-arrow-right"></i>
      </Link>
    </div>
  );
};

export default Perpisahan;