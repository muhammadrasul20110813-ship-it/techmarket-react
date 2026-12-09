import Tugma from "./Tugma";

export default function Banner({ sarlavha, matn }) {
  return (
    <section className="mb-8 mt-7 rounded-blok bg-gradient-to-br from-brend to-binafsha p-6 text-white shadow-yumshoq sm:p-12">
      <div className="max-w-2xl">
        <h1 className="mb-3 text-3xl font-extrabold leading-tight sm:text-4xl">
          {sarlavha}
        </h1>
        <p className="mb-6 text-base opacity-90 sm:text-lg">{matn}</p>
        <Tugma tur="oq" to="/katalog">
          Xarid qilish
        </Tugma>
      </div>
    </section>
  );
}
