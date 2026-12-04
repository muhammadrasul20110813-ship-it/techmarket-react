export default function Toifalar({ toifalar, onTanlash }) {
  return (
    <section className="section">
      <h2 className="section-title">Toifalar</h2>
      <div className="category-strip">
        {toifalar.map((toifa) => (
          <button
            key={toifa}
            type="button"
            className="category-pill"
            onClick={() => onTanlash && onTanlash(toifa)}
          >
            {toifa}
          </button>
        ))}
      </div>
    </section>
  );
}
