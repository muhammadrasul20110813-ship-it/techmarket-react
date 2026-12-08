import { Link } from "react-router";
import { narxFormat, yakuniyNarx } from "../utils";

/* Savatdagi id'larni guruhlab, +/−, ✕ va jami summa bilan ko'rsatadi */
export default function SavatSahifa({ savat, mahsulotlar, onQosh, onKamaytir, onOchirish, onTozalash }) {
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

  const jami = guruhlar.reduce((summa, g) => summa + yakuniyNarx(g.mahsulot) * g.soni, 0);
  const jamiSoni = guruhlar.reduce((s, g) => s + g.soni, 0);

  if (guruhlar.length === 0) {
    return (
      <section className="section">
        <h2 className="section-title">Sizning savatingiz</h2>
        <div className="savat-bosh">
          <p>Savat hozircha bo‘sh.</p>
          <Link to="/katalog" className="admin-tugma">
            Katalogga o‘tish
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <Link to="/katalog" className="orqaga">
        ← Katalogga qaytish
      </Link>

      <h2 className="section-title">Sizning savatingiz</h2>
      <p className="savat-eslatma">
        Tanlangan mahsulotlar brauzer xotirasida saqlanadi — sahifa yangilansa ham yo‘qolmaydi.
      </p>

      <div className="savat-royxat">
        {guruhlar.map((g) => (
          <div className="savat-satr" key={g.mahsulot.id}>
            <span className="savat-rasm">{g.mahsulot.rasm}</span>

            <Link to={`/mahsulot/${g.mahsulot.id}`} className="savat-nomi savat-nomi-havola">
              {g.mahsulot.nomi}
            </Link>

            <div className="savat-son-boshqaruv">
              <button
                type="button"
                className="son-btn"
                onClick={() => onKamaytir(g.mahsulot.id)}
                aria-label="Sonini kamaytirish"
              >
                −
              </button>
              <span className="son-qiymat">{g.soni}</span>
              <button
                type="button"
                className="son-btn"
                onClick={() => onQosh(g.mahsulot.id)}
                aria-label="Sonini oshirish"
              >
                +
              </button>
            </div>

            <span className="savat-summa">{narxFormat(yakuniyNarx(g.mahsulot) * g.soni)} so‘m</span>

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
        <div>
          <span className="savat-yakuniy-yozuv">Jami ({jamiSoni} ta mahsulot)</span>
          <p className="savat-yakuniy">{narxFormat(jami)} so‘m</p>
        </div>
        <div className="savat-harakatlar">
          <button type="button" className="savat-tozalash" onClick={onTozalash}>
            Savatni tozalash
          </button>
          <Link to="/buyurtma" className="admin-tugma">
            Buyurtma berish
          </Link>
        </div>
      </div>
    </section>
  );
}
