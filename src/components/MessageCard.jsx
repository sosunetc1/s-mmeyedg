function MessageCard({ onNext }) {
  return (
    <section className="message-card card">
      <p className="section-tag">Sümmeyye Nur’a özel bir not</p>

      <h2 className="section-title">İyi ki doğdun Sümmeyye Nur 💖</h2>

      <p className="section-text">
        Bugün sadece doğum günün değil, bizim için de çok özel bir gün. Çünkü 13
        yıl önce hayatımıza neşe, renk ve tarifsiz bir güzellik kattın.
      </p>

      <p className="section-text">
        Bazen küçük şeylerle evi güldüren, bazen de varlığıyla herkese iyi gelen
        o güzel kalbin hiç değişmesin. Yeni yaşın sana sağlık, huzur, başarı ve
        kalbini gerçekten mutlu edecek anılar getirsin.
      </p>

      <p className="section-text message-card__highlight">
        İyi ki varsın Sümmeyye Nur. İyi ki bizimlesin. İyi ki doğdun. ✨
      </p>

      <button className="primary-button" onClick={onNext}>
        Anılara Geç 💫
      </button>
    </section>
  );
}

export default MessageCard;
