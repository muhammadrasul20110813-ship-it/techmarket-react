export default function Banner({ sarlavha, matn }) {
  return (
    <section className="hero-banner">
      <div className="hero-content">
        <h1 className="hero-title">{sarlavha}</h1>
        <p className="hero-subtitle">{matn}</p>
        <a href="#katalog" className="hero-btn">Xarid qilish</a>
      </div>
    </section>
  );
}
