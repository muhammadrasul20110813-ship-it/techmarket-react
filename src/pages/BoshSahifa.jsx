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

      <section className="my-8">
        <h2 className="mb-4 text-2xl font-bold">Ommabop mahsulotlar</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
