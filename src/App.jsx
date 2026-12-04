import { useEffect, useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Toifalar from "./components/Toifalar";
import Filtr from "./components/Filtr";
import Kartochka from "./components/Kartochka";
import SavatSahifa from "./components/SavatSahifa";
import AdminSahifa from "./components/AdminSahifa";
import Footer from "./components/Footer";
import boshlangichMahsulotlar from "./mahsulotlar.json";

const SAVAT_KALITI = "techmarket-savat";
const MAHSULOT_KALITI = "techmarket-mahsulotlar";

function savatniYuklash() {
  try {
    const saqlangan = JSON.parse(localStorage.getItem(SAVAT_KALITI));
    return Array.isArray(saqlangan) ? saqlangan : [];
  } catch {
    return [];
  }
}

function mahsulotlarniYuklash() {
  try {
    const saqlangan = JSON.parse(localStorage.getItem(MAHSULOT_KALITI));
    if (Array.isArray(saqlangan)) {
      return saqlangan;
    }
  } catch {
    // buzilgan ma'lumot bo'lsa JSON fayldan boshlaymiz
  }
  return boshlangichMahsulotlar;
}

/* Komponentlar daraxti: App -> Header, sahifa komponentlari, Footer */
export default function App() {
  const [sahifa, setSahifa] = useState("bosh");
  const [savat, setSavat] = useState(savatniYuklash);
  const [qidiruv, setQidiruv] = useState("");
  const [toifa, setToifa] = useState("Hammasi");
  const [mahsulotlar, setMahsulotlar] = useState(mahsulotlarniYuklash);

  useEffect(() => {
    localStorage.setItem(SAVAT_KALITI, JSON.stringify(savat));
  }, [savat]);

  useEffect(() => {
    localStorage.setItem(MAHSULOT_KALITI, JSON.stringify(mahsulotlar));
  }, [mahsulotlar]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [sahifa]);

  function savatgaQosh(id) {
    setSavat((eskiSavat) => [...eskiSavat, id]);
  }

  function savatdanOchirish(id) {
    setSavat((eskiSavat) => eskiSavat.filter((x) => x !== id));
  }

  function savatniTozalash() {
    setSavat([]);
  }

  function mahsulotQoshish(yangiMahsulot) {
    setMahsulotlar((eski) => [yangiMahsulot, ...eski]);
  }

  function mahsulotOchirish(id) {
    setMahsulotlar((eski) => eski.filter((m) => m.id !== id));
    setSavat((eski) => eski.filter((x) => x !== id));
  }

  function boshlangichgaQaytarish() {
    setMahsulotlar(boshlangichMahsulotlar);
    setSavat([]);
  }

  function toifaniTanlash(tanlangan) {
    setToifa(tanlangan);
    setQidiruv("");
    setSahifa("katalog");
  }

  const toifalar = ["Hammasi", ...new Set(mahsulotlar.map((m) => m.toifa))];

  const korinadigan = mahsulotlar.filter((m) => {
    const toifaMos = toifa === "Hammasi" || m.toifa === toifa;
    const qidiruvMos = m.nomi.toLowerCase().includes(qidiruv.trim().toLowerCase());
    return toifaMos && qidiruvMos;
  });

  const ommabop = mahsulotlar.filter((m) => m.mashhur);

  return (
    <>
      <Header savatSoni={savat.length} sahifa={sahifa} setSahifa={setSahifa} />

      <main className="container">
        {sahifa === "bosh" && (
          <>
            <Banner
              sarlavha="Texnologiya dunyosiga xush kelibsiz"
              matn="Eng so‘nggi gadjetlar va aksessuarlarni eng qulay narxlarda toping."
              onXarid={() => setSahifa("katalog")}
            />

            <Toifalar
              toifalar={toifalar.filter((t) => t !== "Hammasi")}
              onTanlash={toifaniTanlash}
            />

            <section className="section">
              <h2 className="section-title">Ommabop mahsulotlar</h2>
              <div className="products-grid">
                {ommabop.map((m) => (
                  <Kartochka
                    key={m.id}
                    mahsulot={m}
                    onQosh={() => savatgaQosh(m.id)}
                    savatdaSoni={savat.filter((id) => id === m.id).length}
                  />
                ))}
              </div>
            </section>
          </>
        )}

        {sahifa === "katalog" && (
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
        )}

        {sahifa === "savat" && (
          <SavatSahifa
            savat={savat}
            mahsulotlar={mahsulotlar}
            onOchirish={savatdanOchirish}
            onTozalash={savatniTozalash}
            onKatalog={() => setSahifa("katalog")}
          />
        )}

        {sahifa === "admin" && (
          <AdminSahifa
            mahsulotlar={mahsulotlar}
            onQoshMahsulot={mahsulotQoshish}
            onOchirMahsulot={mahsulotOchirish}
            onTiklash={boshlangichgaQaytarish}
          />
        )}
      </main>

      <Footer />
    </>
  );
}
