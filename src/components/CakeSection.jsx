import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

function CakeSection({ onContinue }) {
  const [blowStep, setBlowStep] = useState(0);
  const [litCandles, setLitCandles] = useState(3);
  const [isBlowing, setIsBlowing] = useState(false);
  const [candlesOut, setCandlesOut] = useState(false);
  const [showBirthdayTitle, setShowBirthdayTitle] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showContinueButton, setShowContinueButton] = useState(false);

  const timeoutRefs = useRef([]);

  const addTimeout = (callback, delay) => {
    const id = window.setTimeout(callback, delay);
    timeoutRefs.current.push(id);
  };

  useEffect(() => {
    return () => {
      timeoutRefs.current.forEach(clearTimeout);
      timeoutRefs.current = [];
    };
  }, []);

  useEffect(() => {
    if (!showCelebration) return;

    const duration = 2200;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = Math.max(8, Math.floor(40 * (timeLeft / duration)));

      confetti({
        particleCount,
        startVelocity: 34,
        spread: 120,
        ticks: 80,
        origin: {
          x: randomInRange(0.15, 0.35),
          y: randomInRange(0.2, 0.4),
        },
      });

      confetti({
        particleCount,
        startVelocity: 34,
        spread: 120,
        ticks: 80,
        origin: {
          x: randomInRange(0.65, 0.85),
          y: randomInRange(0.2, 0.4),
        },
      });

      confetti({
        particleCount: 10,
        startVelocity: 26,
        spread: 140,
        ticks: 90,
        origin: {
          x: 0.5,
          y: 0.28,
        },
        shapes: ["star"],
        scalar: 1.1,
      });
    }, 220);

    return () => clearInterval(interval);
  }, [showCelebration]);

  const handleBlowCandles = () => {
    if (isBlowing || showContinueButton) return;

    setIsBlowing(true);

    const blowDelay = blowStep === 0 ? 1200 : 1500;

    addTimeout(() => {
      if (blowStep === 0) {
        setLitCandles(2);
        setBlowStep(1);
        setIsBlowing(false);
        return;
      }

      if (blowStep === 1) {
        setLitCandles(0);
        setCandlesOut(true);
        setBlowStep(2);
        setIsBlowing(false);

        addTimeout(() => {
          setShowBirthdayTitle(true);
        }, 900);

        addTimeout(() => {
          setShowCelebration(true);
        }, 1300);

        addTimeout(() => {
          setShowContinueButton(true);
        }, 3200);
      }
    }, blowDelay);
  };

  return (
    <section
      className={`cake-section card ${isBlowing ? "cake-section--active" : ""} ${showBirthdayTitle ? "cake-section--celebrating" : ""}`}
    >
      {showBirthdayTitle && (
        <div className="birthday-title">
          <span className="birthday-title__emoji">🎉</span>
          <h1>İYİ Kİ DOĞDUN SÜMMEYYE NUR</h1>
          <span className="birthday-title__emoji">🎂</span>
        </div>
      )}

      {!showBirthdayTitle && (
        <div className="cake-section__heading">
          <p className="section-tag">Hazır mısın Sümmeyye? 😏</p>
          <h2 className="section-title">Ama dikkatli seç... 😄✨</h2>
        </div>
      )}

      <div className={`blow-stream ${isBlowing ? "blow-stream--active" : ""}`}>
        <span className="blow-stream__wave blow-stream__wave--1" />
        <span className="blow-stream__wave blow-stream__wave--2" />
        <span className="blow-stream__wave blow-stream__wave--3" />
        <span className="blow-stream__wave blow-stream__wave--4" />
      </div>

      <div className={`cake ${isBlowing ? "cake--wind-hit" : ""}`}>
        <div className="cake__candles">
          {[0, 1, 2].map((candleIndex) => (
            <div className="candle" key={candleIndex}>
              {candleIndex < litCandles && <div className="flame" />}
              {candlesOut && candleIndex >= litCandles && (
                <div className="smoke" />
              )}
            </div>
          ))}
        </div>

        <div className="cake__top" />
        <div className="cake__middle" />
        <div className="cake__bottom" />
        <div className="cake__plate" />
      </div>

      {showCelebration && (
        <>
          <div className="sparkles" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, index) => (
              <span
                key={index}
                className={`sparkle sparkle--${(index % 4) + 1}`}
              />
            ))}
          </div>

          <div className="celebration-ring" aria-hidden="true" />
        </>
      )}

      <p className="section-text cake-section__text">
        {blowStep === 0 &&
          !isBlowing &&
          "Hadi bakalım... evin tatlı belası 😄 Mumları üfle de başlayalım."}

        {isBlowing &&
          blowStep === 0 &&
          "Üfleee... ama tam üfleyemiyorsun sanki 😏✨"}

        {blowStep === 1 &&
          !isBlowing &&
          !candlesOut &&
          "Hmm... sadece bir tane mi? 😄 Tekrar dene, hala 2 mum var!"}

        {isBlowing &&
          blowStep === 1 &&
          "İşte bu... son üfleme geliyor, gücünü göster 💨✨"}

        {candlesOut &&
          !showBirthdayTitle &&
          "Tamam tamam... başardın 😄 bütün mumlar söndü..."}

        {showBirthdayTitle &&
          !showContinueButton &&
          "Şaka bir yana... İyi ki doğdun Sümmeyye Nur 🎉💖"}

        {showContinueButton &&
          "13 yıldır hayatımıza ayrı bir enerji katıyorsun... ve evet bazen biraz fazla 😄 Ama iyi ki varsın 💕"}
      </p>

      {!isBlowing && !showContinueButton && (
        <button className="primary-button" onClick={handleBlowCandles}>
          {blowStep === 0 ? "Hadi Üfle Bakalım 😄" : "Bir Daha Dene 😏"}
        </button>
      )}

      {showContinueButton && (
        <button
          className="primary-button secondary-glow-button"
          onClick={onContinue}
        >
          Devam Et 🎁
        </button>
      )}
    </section>
  );
}

export default CakeSection;
