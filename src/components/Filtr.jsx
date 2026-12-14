/* Qidiruv, toifa va narx bo'yicha saralash: uchalasi birga ishlaydi */
export default function Filtr({
  qidiruv,
  setQidiruv,
  toifa,
  setToifa,
  toifalar,
  saralash,
  setSaralash,
}) {
  return (
    <div className="mb-5 flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <input
          type="search"
          value={qidiruv}
          onChange={(e) => setQidiruv(e.target.value)}
          placeholder="Nima qidiryapsiz? Masalan: Nova"
          aria-label="Mahsulot qidirish"
          className="min-h-11 w-full max-w-xl rounded-karta border border-chegara bg-yuza px-4 py-3 text-sm text-matn shadow-yumshoq outline-none transition focus:border-binafsha focus:ring-2 focus:ring-binafsha/30"
        />

        <label className="flex items-center gap-2 text-sm font-semibold text-xira sm:ml-auto">
          <span className="whitespace-nowrap">Saralash</span>
          <select
            value={saralash}
            onChange={(e) => setSaralash(e.target.value)}
            className="min-h-11 w-full rounded-karta border border-chegara bg-yuza px-3 py-2 text-sm text-matn shadow-yumshoq outline-none transition focus:border-binafsha focus:ring-2 focus:ring-binafsha/30 sm:w-auto"
            aria-label="Narx bo'yicha saralash"
          >
            <option value="standart">Standart</option>
            <option value="arzon">Arzonidan</option>
            <option value="qimmat">Qimmatidan</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {toifalar.map((t) => (
          <button
            key={t}
            type="button"
            className={[
              "inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold transition",
              t === toifa
                ? "border-binafsha bg-binafsha text-white shadow-md"
                : "border-chegara bg-yuza text-matn hover:border-binafsha hover:text-binafsha",
            ].join(" ")}
            onClick={() => setToifa(t)}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
