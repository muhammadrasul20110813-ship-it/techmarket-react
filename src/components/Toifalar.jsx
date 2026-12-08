import { Link } from "react-router";

export default function Toifalar({ toifalar }) {
  return (
    <section className="section">
      <h2 className="section-title">Toifalar</h2>
      <div className="category-strip">
        {toifalar.map((toifa) => (
          <Link
            key={toifa}
            className="category-pill"
            to={`/katalog?toifa=${encodeURIComponent(toifa)}`}
          >
            {toifa}
          </Link>
        ))}
      </div>
    </section>
  );
}
