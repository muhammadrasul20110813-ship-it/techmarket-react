import { Link } from "react-router";
import { narxFormat, yakuniyNarx } from "../utils";

/* Bitta mahsulotni props orqali oladi va kartochkani ko'rsatadi */
export default function Kartochka({ mahsulot, onQosh, savatdaSoni = 0 }) {
  const rasmRasmMi = mahsulot.rasm && mahsulot.rasm.includes("/");
  const narx = yakuniyNarx(mahsulot);
  const chegirmaBor = narx < mahsulot.narx;
  const tugabQolgan = Number(mahsulot.omborda) === 0;

  const tugmaMatni = tugabQolgan
    ? "Omborda yo‘q"
    : savatdaSoni > 0
      ? `✓ Savatda (${savatdaSoni})`
      : "Savatga";

  const sinf = mahsulot.rang ? "product-card rangli" : "product-card";
  const uslub = mahsulot.rang ? { "--mahsulot-rang": mahsulot.rang } : undefined;

  return (
    <article className={sinf} style={uslub}>
      <Link className="product-card-link" to={`/mahsulot/${mahsulot.id}`}>
        <div className="product-thumb">
          <div className="product-belgilar">
            {mahsulot.yangi && <span className="belgi belgi-yangi">Yangi</span>}
            {mahsulot.mashhur && <span className="belgi belgi-mashhur">🔥 Mashhur</span>}
          </div>

          {rasmRasmMi ? (
            <img src={mahsulot.rasm} alt={mahsulot.nomi} className="product-img" />
          ) : (
            mahsulot.rasm
          )}
        </div>

        <p className="product-category">
          {mahsulot.toifa}
          {mahsulot.brend ? ` • ${mahsulot.brend}` : ""}
        </p>
        <h3 className="product-title">{mahsulot.nomi}</h3>

        {mahsulot.izoh && <p className="izoh-yozuv">{mahsulot.izoh}</p>}
        <p className="product-desc">{mahsulot.tavsif}</p>

        {mahsulot.kafolat && <p className="qoshimcha-yozuv">Kafolat: {mahsulot.kafolat}</p>}
      </Link>

      <div>
        <p className="product-price">
          {narxFormat(narx)} so‘m
          {chegirmaBor && <span className="eski-narx">{narxFormat(mahsulot.narx)}</span>}
        </p>

        <button
          type="button"
          className={savatdaSoni > 0 ? "product-btn qoshildi" : "product-btn"}
          onClick={onQosh}
          disabled={tugabQolgan}
        >
          {tugmaMatni}
        </button>
      </div>
    </article>
  );
}
