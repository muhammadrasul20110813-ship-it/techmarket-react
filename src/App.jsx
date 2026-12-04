import { useEffect, useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Toifalar from "./components/Toifalar";
import Filtr from "./components/Filtr";
import Kartochka from "./components/Kartochka";
import Footer from "./components/Footer";
import mahsulotlar from "./mahsulotlar.json";

function savatniOxirgiMartaYuklash() {
  try {
    const saqlangan = JSON.parse(localStorage.getItem("savat"));
    return Array.isArray(saqlangan) ? saqlangan : [];
  } catch {
    return [];
  }
}

/* Komponentlar daraxti: App -> Header, Banner, Toifalar, Filtr, Kartochka*N, Footer */
export default function App() {
  const [savat, setSavat] = useState(savatniOxirgiMartaYuklash);
  const [qidiruv, setQidiruv] = useState("");
  const [toifa, setToifa] = useState("Hammasi");

  useEffect(() => {
    localStorage.setItem("savat", JSON.stringify(savat));
  }, [savat]);

  function savatgaQosh(id) {
    setSavat((eskiSavat) => [...eskiSavat, id]);
  }

  const toifalar = ["Hammasi", ...new Set(mahsulotlar.map((m) => m.toifa))];

  const korinadigan = mahsulotlar.filter((m) => {
    const toifaMos = toifa === "Hammasi" || m.toifa === toifa;
    const qidiruvMos = m.nomi.toLowerCase().includes(qidiruv.trim().toLowerCase());
    return toifaMos && qidiruvMos;
  });

  return (
    <>
      <Header savatSoni={savat.length} />
      <main className="container">
        <Banner
          sarlavha="Texnologiya dunyosiga xush kelibsiz"
          matn="Eng so‘nggi gadjetlar va aksessuarlarni eng qulay narxlarda toping."
        />

        <Toifalar toifalar={toifalar.filter((t) => t !== "Hammasi")} />

        <section className="section" id="katalog">
          <h2 className="section-title">Katalog</h2>

          <Filtr
            qidiruv={qidiruv}
            setQidiruv={setQidiruv}
            toifa={toifa}
            setToifa={setToifa}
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
                onQosh={() => savatgaQosh(m.id)}
                savatdaSoni={savat.filter((id) => id === m.id).length}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
