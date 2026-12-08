import { Link, useParams } from "react-router";
import Kartochka from "../components/Kartochka";
import { narxFormat, yakuniyNarx } from "../utils";

export default function MahsulotSahifa({ mahsulotlar, savat, onQosh }) {
  const { id } = useParams();
  const sonId = Number(id);
  const mahsulot = mahsulotlar.find((m) => m.id === sonId || String(m.id) === id);

  if (!mahsulot) {
    return (
      <section className="section">
        <div className="savat-bosh">
          <h2 className="section-title">Mahsulot topilmadi</h2>
          <p>Bu mahsulot mavjud emas yoki o‘chirilgan.</p>
          <Link to="/katalog" className="admin-tugma">
            Katalogga qaytish
          </Link>
        </div>
      </section>
    );
  }

  const rasmRasmMi = mahsulot.rasm && mahsulot.rasm.includes("/");
  const narx = yakuniyNarx(mahsulot);
  const chegirmaBor = narx < mahsulot.narx;
  const tugabQolgan = Number(mahsulot.omborda) === 0;
  const savatdaSoni = savat.filter((x) => String(x) === String(mahsulot.id)).length;

  const oxshash = mahsulotlar
    .filter((m) => m.toifa === mahsulot.toifa && String(m.id) !== String(mahsulot.id))
    .slice(0, 3);

  return (
    <section className="section">
      <Link to="/katalog" className="orqaga">
        ← Katalogga qaytish
      </Link>

      <div className="mahsulot-batafsil">
        <div className="mahsulot-katta-rasm">
          {rasmRasmMi ? (
            <img src={mahsulot.rasm} alt={mahsulot.nomi} className="product-img" />
          ) : (
            <span className="mahsulot-emoji">{mahsulot.rasm}</span>
          )}
        </div>

        <div className="mahsulot-malumot">
          <p className="product-category">
            {mahsulot.toifa}
            {mahsulot.brend ? ` • ${mahsulot.brend}` : ""}
          </p>
          <h1 className="mahsulot-nom">{mahsulot.nomi}</h1>
          {mahsulot.izoh && <p className="izoh-yozuv">{mahsulot.izoh}</p>}
          <p className="mahsulot-tavsif">{mahsulot.tavsif}</p>

          <ul className="mahsulot-xususiyatlar">
            {mahsulot.brend && <li>Brend: {mahsulot.brend}</li>}
            {mahsulot.kafolat && <li>Kafolat: {mahsulot.kafolat}</li>}
            {mahsulot.omborda !== undefined && <li>Omborda: {mahsulot.omborda} dona</li>}
            {mahsulot.rang && (
              <li className="rang-qator-kichik">
                Rang:
                <span className="rang-namuna" style={{ backgroundColor: mahsulot.rang }} />
              </li>
            )}
          </ul>

          <p className="product-price mahsulot-narx">
            {narxFormat(narx)} so‘m
            {chegirmaBor && <span className="eski-narx">{narxFormat(mahsulot.narx)} so‘m</span>}
          </p>

          <button
            type="button"
            className={savatdaSoni > 0 ? "product-btn qoshildi mahsulot-savat-btn" : "product-btn mahsulot-savat-btn"}
            onClick={() => onQosh(mahsulot.id)}
            disabled={tugabQolgan}
          >
            {tugabQolgan ? "Omborda yo‘q" : savatdaSoni > 0 ? `✓ Savatda (${savatdaSoni}) — yana qo‘shish` : "Savatga qo‘shish"}
          </button>
        </div>
      </div>

      {oxshash.length > 0 && (
        <div className="oxshash-blok">
          <h2 className="section-title">O‘xshash mahsulotlar</h2>
          <div className="products-grid">
            {oxshash.map((m) => (
              <Kartochka
                key={m.id}
                mahsulot={m}
                onQosh={() => onQosh(m.id)}
                savatdaSoni={savat.filter((x) => String(x) === String(m.id)).length}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
