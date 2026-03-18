import React, { useState, useEffect } from 'react';

// DATABASE FOTO CAROUSEL (YANG BISA DIGESER ATAS)
const carouselImages = [
  "/assets/gallery corusial 1.jpg",
  "/assets/gallery corusial 2.jpg",
  "/assets/gallery coeusial 3.jpg"
];

// DATABASE FOTO GALLERY (YANG KOTAK-KOTAK BAWAH)
const galleryImages = [
  "/assets/gallery 1.jpg", "/assets/gallery 12.jpg", "/assets/gallery 3.jpg",
  "/assets/gallery 4.jpg", "/assets/gallery 5.jpg", "/assets/gallery 6.jpg",
  "/assets/gsllery 7.jpg", "/assets/gallery 8.jpg", "/assets/gallery 9.jpg",
  "/assets/gallery 10.jpg", "/assets/gallery 11.jpg", "/assets/gallery 12.jpg",
  "/assets/gallery 13.jpg", "/assets/gallery 14.jpg", "/assets/gallery 15.jpg",
  "/assets/gallery 16.jpg", "/assets/gallery 17.jpg", "/assets/gallery 18.jpg",
  "/assets/gallery 19.jpg", "/assets/gallery 20.jpg"
];

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lightboxImg, setLightboxImg] = useState(null); // Nyimpen foto yang lagi di-zoom

  // Fitur Auto-Play Carousel (Geser tiap 5 detik)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer); // Bersihin memori kalo pindah halaman
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

  return (
    <>
      <div className="background-overlay"></div>
      
      <main className="container" style={{ paddingBottom: '100px' }}>
        <div className="page-title">
          <h1>Gallery</h1>
        </div>

        {/* 1. CAROUSEL SECTION */}
        <div className="carousel-container">
          {carouselImages.map((img, index) => (
            <div 
              key={index} 
              className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img src={img} alt={`Slide ${index + 1}`} />
            </div>
          ))}
          <button className="carousel-btn prev" onClick={prevSlide}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <button className="carousel-btn next" onClick={nextSlide}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>

        {/* 2. GALLERY GRID SECTION */}
        <div className="gallery-grid">
          {galleryImages.map((img, index) => (
            <div 
              key={index} 
              className="gallery-item"
              onClick={() => setLightboxImg(img)} // Kalo diklik, masukin ke Lightbox
            >
              <img src={img} alt={`Gallery ${index + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </main>

      {/* 3. LIGHTBOX SECTION (FOTO DI-ZOOM) */}
      {lightboxImg && (
        <div className="lightbox active" onClick={() => setLightboxImg(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImg(null)}>
            <i className="fas fa-times"></i>
          </button>
          <img 
            src={lightboxImg} 
            alt="Zoomed" 
            onClick={(e) => e.stopPropagation()} // Biar kaga nutup kalo fotonya yang diklik
          />
        </div>
      )}
    </>
  );
};

export default Gallery;