function narxniFormatlash(summa) {
  return String(summa).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/* Bitta mahsulotni props orqali oladi va kartochkani ko'rsatadi */
export default function Kartochka({ mahsulot, onQosh, savatdaSoni = 0 }) {
  const rasmRasmMi = mahsulot.rasm && mahsulot.rasm.includes("/");

  return (
    <article className="product-card">
      <div>
        <div className="product-thumb">
          {rasmRasmMi ? (
            <img src={mahsulot.rasm} alt={mahsulot.nomi} className="product-img" />
          ) : (
            mahsulot.rasm
          )}
        </div>
        <p className="product-category">{mahsulot.toifa}</p>
        <h3 className="product-title">{mahsulot.nomi}</h3>
        <p className="product-desc">{mahsulot.tavsif}</p>
      </div>

      <div>
        <p className="product-price">{narxniFormatlash(mahsulot.narx)} so‘m</p>
        <button
          type="button"
          className={savatdaSoni > 0 ? "product-btn qoshildi" : "product-btn"}
          onClick={onQosh}
        >
          {savatdaSoni > 0 ? `✓ Savatda (${savatdaSoni})` : "Savatga"}
        </button>
      </div>
    </article>
  );
}
