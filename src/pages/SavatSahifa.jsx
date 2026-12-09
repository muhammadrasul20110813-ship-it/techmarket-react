import { Link } from "react-router";
import Tugma from "../components/Tugma";
import { narxFormat, yakuniyNarx } from "../utils";

/* Savatdagi id'larni guruhlab, +/−, ✕ va jami summa bilan ko'rsatadi */
export default function SavatSahifa({
  savat,
  mahsulotlar,
  onQosh,
  onKamaytir,
  onOchirish,
  onTozalash,
}) {
  const guruhlar = Object.entries(
    savat.reduce((hisob, id) => {
      hisob[id] = (hisob[id] || 0) + 1;
      return hisob;
    }, {})
  )
    .map(([id, soni]) => ({
      mahsulot: mahsulotlar.find((m) => String(m.id) === String(id)),
      soni,
    }))
    .filter((g) => g.mahsulot);

  const jami = guruhlar.reduce(
    (summa, g) => summa + yakuniyNarx(g.mahsulot) * g.soni,
    0
  );
  const jamiSoni = guruhlar.reduce((s, g) => s + g.soni, 0);

  if (guruhlar.length === 0) {
    return (
      <section className="my-8">
        <h2 className="mb-4 text-2xl font-bold">Sizning savatingiz</h2>
        <div className="rounded-karta border border-dashed border-chegara bg-yuza p-8 text-center text-xira">
          <p className="mb-4">Savat hozircha bo‘sh.</p>
          <Tugma to="/katalog">Katalogga o‘tish</Tugma>
        </div>
      </section>
    );
  }

  return (
    <section className="my-8">
      <Link
        to="/katalog"
        className="mb-3 inline-flex min-h-11 items-center font-bold text-brend hover:underline"
      >
        ← Katalogga qaytish
      </Link>

      <h2 className="mb-2 text-2xl font-bold">Sizning savatingiz</h2>
      <p className="mb-4 text-sm text-xira">
        Tanlangan mahsulotlar brauzer xotirasida saqlanadi — sahifa yangilansa ham
        yo‘qolmaydi.
      </p>

      <div className="grid gap-3">
        {guruhlar.map((g) => (
          <div
            key={g.mahsulot.id}
            className="flex flex-col gap-3 rounded-karta border border-chegara bg-yuza p-4 shadow-yumshoq sm:flex-row sm:items-center sm:gap-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-tugma bg-fon text-2xl">
                {g.mahsulot.rasm}
              </span>
              <Link
                to={`/mahsulot/${g.mahsulot.id}`}
                className="min-w-0 flex-1 font-semibold hover:text-brend"
              >
                {g.mahsulot.nomi}
              </Link>
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <div className="inline-flex items-center rounded-tugma border border-chegara">
                <button
                  type="button"
                  className="flex h-11 w-11 items-center justify-center text-lg font-bold text-xira transition hover:text-brend"
                  onClick={() => onKamaytir(g.mahsulot.id)}
                  aria-label="Sonini kamaytirish"
                >
                  −
                </button>
                <span className="min-w-8 text-center text-sm font-bold">{g.soni}</span>
                <button
                  type="button"
                  className="flex h-11 w-11 items-center justify-center text-lg font-bold text-xira transition hover:text-brend"
                  onClick={() => onQosh(g.mahsulot.id)}
                  aria-label="Sonini oshirish"
                >
                  +
                </button>
              </div>

              <span className="whitespace-nowrap font-extrabold text-brend">
                {narxFormat(yakuniyNarx(g.mahsulot) * g.soni)} so‘m
              </span>

              <button
                type="button"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-tugma border border-chegara bg-fon text-sm font-bold text-xira transition hover:bg-red-50 hover:text-red-700"
                onClick={() => onOchirish(g.mahsulot.id)}
                aria-label={`${g.mahsulot.nomi} ni savatdan o‘chirish`}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-4 rounded-karta border border-chegara bg-yuza p-5 sm:flex-row sm:items-center">
        <div className="flex-1">
          <span className="text-sm font-semibold text-xira">
            Jami ({jamiSoni} ta mahsulot)
          </span>
          <p className="text-2xl font-extrabold text-brend">
            {narxFormat(jami)} so‘m
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Tugma tur="xavf" onClick={onTozalash}>
            Savatni tozalash
          </Tugma>
          <Tugma to="/buyurtma">Buyurtma berish</Tugma>
        </div>
      </div>
    </section>
  );
}
