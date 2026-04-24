import { useState } from "react";

import photo1 from "../assets/images/foto1.jpg";
import photo2 from "../assets/images/foto2.jpg";
import photo3 from "../assets/images/foto3.jpg";
import photo4 from "../assets/images/foto4.jpg";
import photo5 from "../assets/images/foto5.jpg";
import photo6 from "../assets/images/foto6.jpg";
import photo7 from "../assets/images/foto7.jpg";
import photo8 from "../assets/images/foto8.jpg";
import photo9 from "../assets/images/foto9.jpg";
import photo10 from "../assets/images/foto10.jpg";
import photo11 from "../assets/images/foto11.jpg";
import photo12 from "../assets/images/foto12.jpg";
import photo13 from "../assets/images/foto13.jpg";
import photo14 from "../assets/images/foto14.jpg";
import photo15 from "../assets/images/foto15.jpg";

const memories = [
  {
    id: 1,
    image: photo1,
    title: "Tipe Bak Hele",
    note: "Aynaya bakınca senin gördüğün değil bu şu an biz sana bakarken gördüğümüz...",
  },
  {
    id: 2,
    image: photo2,
    title: "Küçük bir hatıra",
    note: "Bu kare de güzel günlerden küçük bir iz.",
  },
  {
    id: 3,
    image: photo3,
    title: "Yine mi Uyuyorsun. ah!",
    note: "Uyurkende baş belasısın :) şaka şaka iyiki doğdun.",
  },
  {
    id: 4,
    image: photo4,
    title: "Sümmeyye Nur ✨",
    note: "Her fotoğrafta ayrı bir güzellik var.",
  },
  {
    id: 5,
    image: photo5,
    title: "Birlikte geçen zaman",
    note: "Bazen en güzel şey, birlikte geçirilen küçük anlardır.",
  },
  {
    id: 6,
    image: photo6,
    title: "Tatlı bir anı",
    note: "Bu fotoğraf da güzel bir günün hatırası olarak kalsın.",
  },
  {
    id: 7,
    image: photo7,
    title: "Güzel günlerden biri",
    note: "İyi ki böyle anılar birikmiş.",
  },
  {
    id: 8,
    image: photo8,
    title: "Hatıralar",
    note: "Zaman geçiyor ama güzel anılar hep kalıyor.",
  },
  {
    id: 9,
    image: photo9,
    title: "Kalpten bir kare",
    note: "Bu kare de 2 melek var... Sameti boşverin o napıyor bende çözemedim.",
  },
  {
    id: 10,
    image: photo10,
    title: "Nice güzel yıllara",
    note: "Yeni yaşında daha nice güzel anıların olsun.",
  },
  {
    id: 11,
    image: photo11,
    title: "13 yaş hatırası",
    note: "Bugün 13 yaşına girerken bu anılar burada kalsın.",
  },
  {
    id: 12,
    image: photo12,
    title: "Güzel kalbin",
    note: "Kalbin hep güzel insanlarla ve güzel günlerle karşılaşsın.",
  },
  {
    id: 13,
    image: photo13,
    title: "Bir fotoğraf, bir anı",
    note: "Küçük bir kare, büyük bir hatıra.",
  },
  {
    id: 14,
    image: photo14,
    title: "Hep gül",
    note: "Her yaşında yüzün böyle gülsün.",
  },
  {
    id: 15,
    image: photo15,
    title: "Ve bu sadece başlangıç",
    note: "Yeni yaşın sana çok daha güzel anılar getirsin. 💖",
  },
];

function GallerySection({ onNext }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentMemory = memories[currentIndex];
  const isFirstPhoto = currentIndex === 0;
  const isLastPhoto = currentIndex === memories.length - 1;

  const handlePrevious = () => {
    if (!isFirstPhoto) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    }
  };

  const handleNext = () => {
    if (isLastPhoto) {
      onNext();
      return;
    }

    setCurrentIndex((prevIndex) => prevIndex + 1);
  };

  return (
    <section className="gallery-section card">
      <p className="section-tag">Senin için seçilen kareler</p>
      <h2 className="section-title">Anılar 📸</h2>

      <article className="gallery-card gallery-card--image">
        <img
          src={currentMemory.image}
          alt={currentMemory.title}
          className="gallery-card__image"
        />

        <div className="gallery-card__overlay">
          <h3 className="gallery-card__title">{currentMemory.title}</h3>
          <p className="gallery-card__note">{currentMemory.note}</p>
        </div>
      </article>

      <div className="gallery-section__controls">
        <button
          className="primary-button"
          onClick={handlePrevious}
          disabled={isFirstPhoto}
        >
          Önceki
        </button>

        <span className="gallery-section__counter">
          {currentIndex + 1} / {memories.length}
        </span>

        <button className="primary-button" onClick={handleNext}>
          {isLastPhoto ? "Son Sürprize Geç 🎁" : "Sonraki"}
        </button>
      </div>
    </section>
  );
}

export default GallerySection;
