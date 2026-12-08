import Banner from "../components/Banner";
import Toifalar from "../components/Toifalar";
import Kartochka from "../components/Kartochka";

export default function BoshSahifa({ mahsulotlar, savat, onQosh }) {
  const ommabop = mahsulotlar.filter((m) => m.mashhur);
  const toifalar = [...new Set(mahsulotlar.map((m) => m.toifa))];

  return (
    <>
      <Banner
        sarlavha="Texnologiya dunyosiga xush kelibsiz"
        matn="Eng so‘nggi gadjetlar va aksessuarlarni eng qulay narxlarda toping."
      />

      <Toifalar toifalar={toifalar} />

      <section className="section">
        <h2 className="section-title">Ommabop mahsulotlar</h2>
        <div className="products-grid">
          {ommabop.map((m) => (
            <Kartochka
              key={m.id}
              mahsulot={m}
              onQosh={() => onQosh(m.id)}
              savatdaSoni={savat.filter((id) => id === m.id).length}
            />
          ))}
        </div>
      </section>
    </>
  );
}
