import Tugma from "../components/Tugma";

export default function Topilmadi() {
  return (
    <section className="my-8">
      <div className="rounded-karta border border-dashed border-chegara bg-yuza p-10 text-center text-xira">
        <p className="mb-2 text-6xl font-extrabold leading-none text-brend">404</p>
        <h1 className="mb-2 text-2xl font-bold text-matn">Sahifa topilmadi</h1>
        <p className="mb-4">Siz qidirgan sahifa mavjud emas yoki ko‘chirilgan.</p>
        <Tugma to="/">Bosh sahifaga qaytish</Tugma>
      </div>
    </section>
  );
}
