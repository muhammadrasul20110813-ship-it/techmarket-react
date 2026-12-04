export default function Banner({ sarlavha, matn, onXarid }) {
  return (
    <section className="hero-banner">
      <div className="hero-content">
        <h1 className="hero-title">{sarlavha}</h1>
        <p className="hero-subtitle">{matn}</p>
        <button type="button" className="hero-btn" onClick={onXarid}>
          Xarid qilish
        </button>
      </div>
    </section>
  );
}
