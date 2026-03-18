import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const KataKata = () => {
  const [textBaru, setTextBaru] = useState("");
  const teksAsli = "T ak terasa tiga tahun sudah berlalu.\n\nDari awal kita bertemu dengan seragam abu-abu, berjuang bersama di tengah bisingnya mesin bubut, bau pelumas, dan panasnya bengkel kebanggaan kita.\n\nXII PM 1 bukan cuma sekadar nama kelas, tapi tentang persaudaraan yang dibentuk dari keringat dan canda tawa.\n\nHari ini jalan kita mungkin mulai berbeda. Ada yang langsung bekerja, kuliah, atau mencari arahnya sendiri. Tapi ingatlah kawan, mesin boleh berhenti berputar, tapi solidaritas PM 1 tidak akan pernah pudar.\n\nTerbanglah yang tinggi, kejar mimpi kalian sampai batas tertinggi!\nSampai jumpa di puncak kesuksesan dengan seragam kebanggaan kita masing-masing.\n\nTerima kasih untuk segalanya, XII PM 1.";

  useEffect(() => {
    let index = 0;
    const speed = 80; // Kecepatan ngetik
    let timer;

    const ngetik = () => {
      if (index < teksAsli.length) {
        setTextBaru(prev => prev + teksAsli.charAt(index));
        index++;
        timer = setTimeout(ngetik, speed);
      }
    };

    // Mulai ngetik setelah jeda 1 detik
    const startDelay = setTimeout(ngetik, 1000);

    return () => {
      clearTimeout(timer);
      clearTimeout(startDelay);
    };
  }, []);

  return (
    <div className="kata-container">
      {/* Teks Ngetik */}
      <div className="typewriter">
        {textBaru}
      </div>

      {/* Tombol Back */}
      <Link to="/" className="back-home">
        <i className="fas fa-home"></i> Kembali ke Beranda
      </Link>
    </div>
  );
};

export default KataKata;