function narxniFormatlash(summa) {
  return String(summa).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/* Bitta mahsulotni props orqali oladi va kartochkani ko'rsatadi */
export default function Kartochka({ mahsulot }) {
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
        <button type="button" className="product-btn">Savatga</button>
      </div>
    </article>
  );
}
