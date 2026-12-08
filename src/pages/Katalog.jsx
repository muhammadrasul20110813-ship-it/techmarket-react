import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import Filtr from "../components/Filtr";
import Kartochka from "../components/Kartochka";

export default function Katalog({ mahsulotlar, savat, onQosh }) {
  const [qidiruv, setQidiruv] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const toifalar = useMemo(() => ["Hammasi", ...new Set(mahsulotlar.map((m) => m.toifa))], [mahsulotlar]);
  const urlToifa = searchParams.get("toifa") || "Hammasi";
  const toifa = toifalar.includes(urlToifa) ? urlToifa : "Hammasi";

  const korinadigan = mahsulotlar.filter((m) => {
    const toifaMos = toifa === "Hammasi" || m.toifa === toifa;
    const qidiruvMos = m.nomi.toLowerCase().includes(qidiruv.trim().toLowerCase());
    return toifaMos && qidiruvMos;
  });

  function toifaniTanlash(yangi) {
    if (yangi === "Hammasi") {
      setSearchParams({});
    } else {
      setSearchParams({ toifa: yangi });
    }
  }

  return (
    <section className="section" id="katalog">
      <h2 className="section-title">Katalog</h2>

      <Filtr
        qidiruv={qidiruv}
        setQidiruv={setQidiruv}
        toifa={toifa}
        setToifa={toifaniTanlash}
        toifalar={toifalar}
      />

      {korinadigan.length === 0 && (
        <p className="topilmadi">Afsus, hech narsa topilmadi. Boshqacha yozib ko‘ring.</p>
      )}

      <div className="products-grid">
        {korinadigan.map((m) => (
          <Kartochka
            key={m.id}
            mahsulot={m}
            onQosh={() => onQosh(m.id)}
            savatdaSoni={savat.filter((id) => id === m.id).length}
          />
        ))}
      </div>
    </section>
  );
}
