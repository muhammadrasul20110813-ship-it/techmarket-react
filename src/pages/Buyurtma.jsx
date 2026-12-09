import { useState } from "react";
import { Link } from "react-router";
import Tugma from "../components/Tugma";
import { narxFormat, yakuniyNarx } from "../utils";

const MAYDON_SINF =
  "min-h-11 w-full rounded-tugma border border-chegara bg-fon px-3 py-2.5 text-sm text-matn outline-none transition focus:border-brend focus:ring-2 focus:ring-brend/30";
const YORLIQ_SINF = "text-sm font-semibold text-xira";

export default function Buyurtma({ savat, mahsulotlar, onTozalash }) {
  const [ism, setIsm] = useState("");
  const [telefon, setTelefon] = useState("+998 ");
  const [manzil, setManzil] = useState("");
  const [izoh, setIzoh] = useState("");
  const [xatolar, setXatolar] = useState({});
  const [buyurtma, setBuyurtma] = useState(null);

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
    (s, g) => s + yakuniyNarx(g.mahsulot) * g.soni,
    0
  );

  function tekshir() {
    const yangiXatolar = {};
    if (ism.trim().length < 2) {
      yangiXatolar.ism = "Ism kamida 2 ta harfdan iborat bo‘lsin.";
    }

    const faqatRaqam = telefon.replace(/\s/g, "");
    if (!/^\+998\d{9}$/.test(faqatRaqam)) {
      yangiXatolar.telefon =
        "Telefon +998 dan keyin 9 ta raqam bo‘lishi kerak. Masalan: +998 90 123 45 67";
    }

    if (manzil.trim().length < 5) {
      yangiXatolar.manzil = "Manzil kamida 5 ta belgidan iborat bo‘lsin.";
    }

    return yangiXatolar;
  }

  function yuborish(e) {
    e.preventDefault();
    const topilgan = tekshir();
    setXatolar(topilgan);

    if (Object.keys(topilgan).length > 0) {
      return;
    }

    const yangiBuyurtma = {
      raqam: "TM-" + Date.now().toString().slice(-6),
      ism: ism.trim(),
      telefon: telefon.replace(/\s/g, ""),
      manzil: manzil.trim(),
      izoh: izoh.trim(),
      jami,
      mahsulotlar: guruhlar.map((g) => ({
        nomi: g.mahsulot.nomi,
        soni: g.soni,
        narx: yakuniyNarx(g.mahsulot),
      })),
    };

    console.log("Yangi buyurtma:", yangiBuyurtma);
    setBuyurtma(yangiBuyurtma);
    onTozalash();
  }

  if (buyurtma) {
    return (
      <section className="my-8">
        <div className="mx-auto max-w-xl rounded-blok border border-chegara bg-yuza p-7 text-center shadow-yumshoq sm:p-9">
          <p className="mb-2 text-5xl" aria-hidden="true">
            ✅
          </p>
          <h1 className="mb-2 text-3xl font-extrabold">Rahmat, {buyurtma.ism}!</h1>
          <p className="mb-5 text-xira">
            Buyurtmangiz qabul qilindi. Tez orada operatorimiz siz bilan bog‘lanadi.
          </p>
          <div className="mb-5 grid gap-2 rounded-karta bg-[#F8FAFC] p-4 text-left">
            <p>
              <b>Buyurtma raqami:</b> {buyurtma.raqam}
            </p>
            <p>
              <b>Telefon:</b> {buyurtma.telefon}
            </p>
            <p>
              <b>Manzil:</b> {buyurtma.manzil}
            </p>
            <p>
              <b>Jami:</b> {narxFormat(buyurtma.jami)} so‘m
            </p>
          </div>
          <Tugma to="/">Bosh sahifaga qaytish</Tugma>
        </div>
      </section>
    );
  }

  if (guruhlar.length === 0) {
    return (
      <section className="my-8">
        <div className="rounded-karta border border-dashed border-chegara bg-yuza p-8 text-center text-xira">
          <h1 className="mb-2 text-2xl font-bold text-matn">Savat bo‘sh</h1>
          <p className="mb-4">Buyurtma berish uchun avval mahsulot tanlang.</p>
          <Tugma to="/katalog">Katalogga o‘tish</Tugma>
        </div>
      </section>
    );
  }

  return (
    <section className="my-8">
      <Link
        to="/savat"
        className="mb-3 inline-flex min-h-11 items-center font-bold text-brend hover:underline"
      >
        ← Savatga qaytish
      </Link>

      <h1 className="mb-4 text-2xl font-bold">Buyurtma berish</h1>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <form
          className="grid gap-3 rounded-blok border border-chegara bg-yuza p-5 shadow-yumshoq sm:p-6"
          onSubmit={yuborish}
          noValidate
        >
          <label htmlFor="buy-ism" className={YORLIQ_SINF}>
            Ism *
          </label>
          <input
            id="buy-ism"
            type="text"
            value={ism}
            onChange={(e) => setIsm(e.target.value)}
            placeholder="Ismingiz"
            className={MAYDON_SINF}
            aria-invalid={Boolean(xatolar.ism)}
          />
          {xatolar.ism && (
            <p className="text-sm font-semibold text-xato">{xatolar.ism}</p>
          )}

          <label htmlFor="buy-tel" className={YORLIQ_SINF}>
            Telefon raqam *
          </label>
          <input
            id="buy-tel"
            type="tel"
            value={telefon}
            onChange={(e) => setTelefon(e.target.value)}
            placeholder="+998 90 123 45 67"
            className={MAYDON_SINF}
            aria-invalid={Boolean(xatolar.telefon)}
          />
          {xatolar.telefon && (
            <p className="text-sm font-semibold text-xato">{xatolar.telefon}</p>
          )}

          <label htmlFor="buy-manzil" className={YORLIQ_SINF}>
            Yetkazib berish manzili *
          </label>
          <input
            id="buy-manzil"
            type="text"
            value={manzil}
            onChange={(e) => setManzil(e.target.value)}
            placeholder="Shahar, ko‘cha, uy"
            className={MAYDON_SINF}
            aria-invalid={Boolean(xatolar.manzil)}
          />
          {xatolar.manzil && (
            <p className="text-sm font-semibold text-xato">{xatolar.manzil}</p>
          )}

          <label htmlFor="buy-izoh" className={YORLIQ_SINF}>
            Izoh (ixtiyoriy)
          </label>
          <textarea
            id="buy-izoh"
            value={izoh}
            onChange={(e) => setIzoh(e.target.value)}
            placeholder="Masalan: yetkazish vaqti..."
            rows="3"
            className="w-full resize-y rounded-tugma border border-chegara bg-fon px-3 py-2.5 text-sm text-matn outline-none transition focus:border-brend focus:ring-2 focus:ring-brend/30"
          />

          <div className="mt-1 flex flex-wrap gap-2">
            <Tugma type="submit">Buyurtmani tasdiqlash</Tugma>
          </div>
        </form>

        <div className="self-start rounded-blok border border-chegara bg-yuza p-5 shadow-yumshoq sm:p-6 lg:sticky lg:top-24">
          <h2 className="mb-3 text-lg font-bold">Buyurtma tarkibi</h2>
          <div className="mb-4 grid gap-2.5">
            {guruhlar.map((g) => (
              <div
                className="flex justify-between gap-3 border-b border-dashed border-chegara pb-2.5 text-sm"
                key={g.mahsulot.id}
              >
                <span>
                  {g.mahsulot.nomi} × {g.soni}
                </span>
                <b className="whitespace-nowrap">
                  {narxFormat(yakuniyNarx(g.mahsulot) * g.soni)} so‘m
                </b>
              </div>
            ))}
          </div>
          <p className="text-lg">
            Jami: <b className="text-brend">{narxFormat(jami)} so‘m</b>
          </p>
        </div>
      </div>
    </section>
  );
}
