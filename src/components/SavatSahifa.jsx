import { narxFormat, yakuniyNarx } from "../utils";

/* Savatdagi id'larni guruhlab, × miqdor, ✕ va jami summa bilan ko'rsatadi */
export default function SavatSahifa({ savat, mahsulotlar, onOchirish, onTozalash, onKatalog }) {
  const guruhlar = Object.entries(
    savat.reduce((hisob, id) => {
      hisob[id] = (hisob[id] || 0) + 1;
      return hisob;
    }, {})
  )
    .map(([id, soni]) => ({
      mahsulot: mahsulotlar.find((m) => m.id === id),
      soni,
    }))
    .filter((g) => g.mahsulot);

  const jami = guruhlar.reduce(
    (summa, g) => summa + yakuniyNarx(g.mahsulot) * g.soni,
    0
  );

  if (guruhlar.length === 0) {
    return (
      <section className="section">
        <h2 className="section-title">Sizning savatingiz</h2>
        <div className="savat-bosh">
          <p>Savat hozircha bo‘sh.</p>
          <button type="button" className="admin-tugma" onClick={onKatalog}>
            Katalogga o‘tish
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <button type="button" className="orqaga" onClick={onKatalog}>
        ← Katalogga qaytish
      </button>

      <h2 className="section-title">Sizning savatingiz</h2>
      <p className="savat-eslatma">
        Tanlangan mahsulotlar brauzer xotirasida saqlanadi — sahifa almashsa ham yo‘qolmaydi.
      </p>

      <div className="savat-royxat">
        {guruhlar.map((g) => (
          <div className="savat-satr" key={g.mahsulot.id}>
            <span className="savat-rasm">{g.mahsulot.rasm}</span>
            <span className="savat-nomi">
              {g.mahsulot.nomi} × {g.soni}
            </span>
            <span className="savat-summa">
              {narxFormat(yakuniyNarx(g.mahsulot) * g.soni)} so‘m
            </span>
            <button
              type="button"
              className="savat-ochirish"
              onClick={() => onOchirish(g.mahsulot.id)}
              aria-label={`${g.mahsulot.nomi} ni savatdan o‘chirish`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="savat-yakuniy-quti">
        <span className="savat-yakuniy-yozuv">Jami summa</span>
        <span className="savat-yakuniy">{narxFormat(jami)} so‘m</span>
        <button type="button" className="savat-tozalash" onClick={onTozalash}>
          Savatni tozalash
        </button>
      </div>
    </section>
  );
}
