/* Qidiruv maydoni va toifa tugmalari: ikkalasi birga filtrlaydi */
export default function Filtr({ qidiruv, setQidiruv, toifa, setToifa, toifalar }) {
  return (
    <div className="mb-5 flex flex-col gap-4">
      <input
        type="search"
        value={qidiruv}
        onChange={(e) => setQidiruv(e.target.value)}
        placeholder="Nima qidiryapsiz? Masalan: Nova"
        aria-label="Mahsulot qidirish"
        className="min-h-11 w-full max-w-xl rounded-karta border border-chegara bg-yuza px-4 py-3 text-sm text-matn shadow-yumshoq outline-none transition focus:border-binafsha focus:ring-2 focus:ring-binafsha/30"
      />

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
