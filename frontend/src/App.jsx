import Header from "./components/Header";
import Banner from "./components/Banner";
import Toifalar from "./components/Toifalar";
import Kartochka from "./components/Kartochka";
import Footer from "./components/Footer";
import mahsulotlar from "./mahsulotlar.json";

/* Komponentlar daraxti: App -> Header, Banner, Toifalar, Kartochka*N, Footer */
export default function App() {
  const toifalar = [...new Set(mahsulotlar.map((m) => m.toifa))];

  return (
    <>
      <Header />
      <main className="container">
        <Banner
          sarlavha="Texnologiya dunyosiga xush kelibsiz"
          matn="Eng so‘nggi gadjetlar va aksessuarlarni eng qulay narxlarda toping."
        />

        <Toifalar toifalar={toifalar} />

        <section className="section" id="katalog">
          <h2 className="section-title">Katalog</h2>
          <div className="products-grid">
            {mahsulotlar.map((m) => (
              <Kartochka key={m.id} mahsulot={m} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
