/* Qidiruv maydoni va toifa tugmalari: ikkalasi birga filtrlaydi */
export default function Filtr({ qidiruv, setQidiruv, toifa, setToifa, toifalar }) {
  return (
    <div className="filtr">
      <input
        type="search"
        className="filtr-qidiruv"
        value={qidiruv}
        onChange={(e) => setQidiruv(e.target.value)}
        placeholder="Nima qidiryapsiz? Masalan: Nova"
        aria-label="Mahsulot qidirish"
      />

      <div className="filtr-toifalar">
        {toifalar.map((t) => (
          <button
            key={t}
            type="button"
            className={t === toifa ? "toifa tanlangan" : "toifa"}
            onClick={() => setToifa(t)}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
