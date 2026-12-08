import { useState } from "react";
import { Link } from "react-router";
import { narxFormat, yakuniyNarx } from "../utils";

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
    .map(([id, soni]) => ({ mahsulot: mahsulotlar.find((m) => m.id === id), soni }))
    .filter((g) => g.mahsulot);

  const jami = guruhlar.reduce((s, g) => s + yakuniyNarx(g.mahsulot) * g.soni, 0);

  function tekshir() {
    const yangiXatolar = {};
    if (ism.trim().length < 2) {
      yangiXatolar.ism = "Ism kamida 2 ta harfdan iborat bo‘lsin.";
    }

    const faqatRaqam = telefon.replace(/\s/g, "");
    if (!/^\+998\d{9}$/.test(faqatRaqam)) {
      yangiXatolar.telefon = "Telefon +998 dan keyin 9 ta raqam bo‘lishi kerak. Masalan: +998 90 123 45 67";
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
      <section className="section">
        <div className="buyurtma-tayyor">
          <p className="buyurtma-belgi">✅</p>
          <h2 className="section-title">Rahmat, {buyurtma.ism}!</h2>
          <p className="buyurtma-matn">
            Buyurtmangiz qabul qilindi. Tez orada operatorimiz siz bilan bog‘lanadi.
          </p>
          <div className="buyurtma-xulosa">
            <p><b>Buyurtma raqami:</b> {buyurtma.raqam}</p>
            <p><b>Telefon:</b> {buyurtma.telefon}</p>
            <p><b>Manzil:</b> {buyurtma.manzil}</p>
            <p><b>Jami:</b> {narxFormat(buyurtma.jami)} so‘m</p>
          </div>
          <Link to="/" className="admin-tugma">
            Bosh sahifaga qaytish
          </Link>
        </div>
      </section>
    );
  }

  if (guruhlar.length === 0) {
    return (
      <section className="section">
        <div className="savat-bosh">
          <h2 className="section-title">Savat bo‘sh</h2>
          <p>Buyurtma berish uchun avval mahsulot tanlang.</p>
          <Link to="/katalog" className="admin-tugma">
            Katalogga o‘tish
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <Link to="/savat" className="orqaga">
        ← Savatga qaytish
      </Link>

      <h2 className="section-title">Buyurtma berish</h2>

      <div className="buyurtma-tuzilma">
        <form className="admin-karta buyurtma-forma" onSubmit={yuborish} noValidate>
          <label htmlFor="buy-ism">Ism *</label>
          <input
            id="buy-ism"
            type="text"
            value={ism}
            onChange={(e) => setIsm(e.target.value)}
            placeholder="Ismingiz"
          />
          {xatolar.ism && <p className="xato-matn">{xatolar.ism}</p>}

          <label htmlFor="buy-tel">Telefon raqam *</label>
          <input
            id="buy-tel"
            type="tel"
            value={telefon}
            onChange={(e) => setTelefon(e.target.value)}
            placeholder="+998 90 123 45 67"
          />
          {xatolar.telefon && <p className="xato-matn">{xatolar.telefon}</p>}

          <label htmlFor="buy-manzil">Yetkazib berish manzili *</label>
          <input
            id="buy-manzil"
            type="text"
            value={manzil}
            onChange={(e) => setManzil(e.target.value)}
            placeholder="Shahar, ko‘cha, uy"
          />
          {xatolar.manzil && <p className="xato-matn">{xatolar.manzil}</p>}

          <label htmlFor="buy-izoh">Izoh (ixtiyoriy)</label>
          <textarea
            id="buy-izoh"
            value={izoh}
            onChange={(e) => setIzoh(e.target.value)}
            placeholder="Masalan: yetkazish vaqti..."
            rows="3"
          />

          <div className="admin-harakatlar">
            <button type="submit" className="admin-tugma">
              Buyurtmani tasdiqlash
            </button>
          </div>
        </form>

        <div className="admin-karta buyurtma-xulosa-karta">
          <h3 className="admin-royxat-sarlavha">Buyurtma tarkibi</h3>
          <div className="buyurtma-qatorlar">
            {guruhlar.map((g) => (
              <div className="buyurtma-qator" key={g.mahsulot.id}>
                <span>{g.mahsulot.nomi} × {g.soni}</span>
                <b>{narxFormat(yakuniyNarx(g.mahsulot) * g.soni)} so‘m</b>
              </div>
            ))}
          </div>
          <p className="buyurtma-jami">
            Jami: <b>{narxFormat(jami)} so‘m</b>
          </p>
        </div>
      </div>
    </section>
  );
}
