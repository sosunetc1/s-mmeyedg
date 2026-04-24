function IntroCard({ onStart }) {
  return (
    <section className="intro-card">
      <div className="intro-card__sparkles" aria-hidden="true">
        <span className="intro-card__sparkle intro-card__sparkle--1">✨</span>
        <span className="intro-card__sparkle intro-card__sparkle--2">⭐</span>
        <span className="intro-card__sparkle intro-card__sparkle--3">✨</span>
      </div>

      <p className="intro-card__tag">
        Sümmeyye Nur için küçük bir doğum günü sürprizi hazırlandı
      </p>

      <h1 className="intro-card__title">
        İyi ki doğdun <span className="intro-card__name">Sümmeyye Nur</span> 🎂
      </h1>

      <p className="intro-card__text">
        Bugün senin günün. 13 yaşına girerken, bu küçük sürprizi sana içten bir
        hatıra olarak hazırladım. Umarım her adımında yüzünde güzel bir
        gülümseme bırakır. ✨
      </p>

      <button className="primary-button intro-card__button" onClick={onStart}>
        Sürprizi Aç 🎁
      </button>

      <p className="intro-card__hint">
        Hazırsan güzel bir yolculuk başlıyor 💖
      </p>
    </section>
  );
}

export default IntroCard;
