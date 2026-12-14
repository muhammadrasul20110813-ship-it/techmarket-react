import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import Filtr from "../components/Filtr";
import Kartochka from "../components/Kartochka";
import { yakuniyNarx } from "../utils";

export default function Katalog({ mahsulotlar, savat, onQosh }) {
  const [qidiruv, setQidiruv] = useState("");
  const [saralash, setSaralash] = useState("standart");
  const [searchParams, setSearchParams] = useSearchParams();
  const toifalar = useMemo(
    () => ["Hammasi", ...new Set(mahsulotlar.map((m) => m.toifa))],
    [mahsulotlar]
  );
  const urlToifa = searchParams.get("toifa") || "Hammasi";
  const toifa = toifalar.includes(urlToifa) ? urlToifa : "Hammasi";

  const korinadigan = mahsulotlar
    .filter((m) => {
      const toifaMos = toifa === "Hammasi" || m.toifa === toifa;
      const qidiruvMos = m.nomi.toLowerCase().includes(qidiruv.trim().toLowerCase());
      return toifaMos && qidiruvMos;
    })
    .sort((a, b) => {
      if (saralash === "arzon") return yakuniyNarx(a) - yakuniyNarx(b);
      if (saralash === "qimmat") return yakuniyNarx(b) - yakuniyNarx(a);
      return 0;
    });

  function toifaniTanlash(yangi) {
    if (yangi === "Hammasi") {
      setSearchParams({});
    } else {
      setSearchParams({ toifa: yangi });
    }
  }

  return (
    <section className="my-8" id="katalog">
      <h2 className="mb-4 text-2xl font-bold">Katalog</h2>

      <Filtr
        qidiruv={qidiruv}
        setQidiruv={setQidiruv}
        toifa={toifa}
        setToifa={toifaniTanlash}
        toifalar={toifalar}
        saralash={saralash}
        setSaralash={setSaralash}
      />

      {korinadigan.length === 0 && (
        <p className="mb-5 rounded-karta border border-dashed border-chegara bg-yuza p-8 text-center font-semibold text-xira">
          Afsus, hech narsa topilmadi. Boshqacha yozib ko‘ring.
        </p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
