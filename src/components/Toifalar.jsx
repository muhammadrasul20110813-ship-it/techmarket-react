import { Link } from "react-router";

export default function Toifalar({ toifalar }) {
  return (
    <section className="my-8">
      <h2 className="mb-4 text-2xl font-bold">Toifalar</h2>
      <div className="flex flex-wrap gap-2">
        {toifalar.map((toifa) => (
          <Link
            key={toifa}
            to={`/katalog?toifa=${encodeURIComponent(toifa)}`}
            className="inline-flex min-h-11 items-center rounded-full border border-chegara bg-yuza px-4 py-2 text-sm font-semibold transition hover:border-brend hover:text-brend"
          >
            {toifa}
          </Link>
        ))}
      </div>
    </section>
  );
}
