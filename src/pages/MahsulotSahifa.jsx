import { Link, useParams } from "react-router";
import Kartochka from "../components/Kartochka";
import Tugma from "../components/Tugma";
import { narxFormat, yakuniyNarx } from "../utils";

export default function MahsulotSahifa({ mahsulotlar, savat, onQosh }) {
  const { id } = useParams();
  const mahsulot = mahsulotlar.find((m) => String(m.id) === id);

  if (!mahsulot) {
    return (
      <section className="my-8">
        <div className="rounded-karta border border-dashed border-chegara bg-yuza p-8 text-center text-xira">
          <h2 className="mb-2 text-2xl font-bold text-matn">Mahsulot topilmadi</h2>
          <p className="mb-4">Bu mahsulot mavjud emas yoki o‘chirilgan.</p>
          <Tugma to="/katalog">Katalogga qaytish</Tugma>
        </div>
      </section>
    );
  }

  const rasmRasmMi = mahsulot.rasm && mahsulot.rasm.includes("/");
  const narx = yakuniyNarx(mahsulot);
  const chegirmaBor = narx < mahsulot.narx;
  const tugabQolgan = Number(mahsulot.omborda) === 0;
  const savatdaSoni = savat.filter((x) => String(x) === String(mahsulot.id)).length;

  const oxshash = mahsulotlar
    .filter((m) => m.toifa === mahsulot.toifa && String(m.id) !== String(mahsulot.id))
    .slice(0, 3);

  return (
    <section className="my-8">
      <Link
        to="/katalog"
        className="mb-3 inline-flex min-h-11 items-center font-bold text-brend hover:underline"
      >
        ← Katalogga qaytish
      </Link>

      <div className="grid gap-8 rounded-blok border border-chegara bg-yuza p-5 shadow-yumshoq sm:p-8 lg:grid-cols-[minmax(0,420px)_1fr]">
        <div className="flex min-h-80 items-center justify-center rounded-karta bg-[#F8FAFC] p-6">
          {rasmRasmMi ? (
            <img
              src={mahsulot.rasm}
              alt={mahsulot.nomi}
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
              className="max-h-90 w-full object-contain"
            />
          ) : (
            <span className="text-8xl leading-none" aria-hidden="true">
              {mahsulot.rasm}
            </span>
          )}
        </div>

        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-xira">
            {mahsulot.toifa}
            {mahsulot.brend ? ` • ${mahsulot.brend}` : ""}
          </p>
          <h1 className="mb-3 text-3xl font-extrabold leading-tight">
            {mahsulot.nomi}
          </h1>

          {mahsulot.izoh && (
            <p className="mb-2 text-sm italic text-brend">{mahsulot.izoh}</p>
          )}
          <p className="mb-4 text-base text-xira">{mahsulot.tavsif}</p>

          <ul className="mb-5 grid gap-2">
            {mahsulot.brend && (
              <li className="flex gap-2 text-sm">
                <span className="font-bold text-brend">•</span> Brend: {mahsulot.brend}
              </li>
            )}
            {mahsulot.kafolat && (
              <li className="flex gap-2 text-sm">
                <span className="font-bold text-brend">•</span> Kafolat: {mahsulot.kafolat}
              </li>
            )}
            {mahsulot.omborda !== undefined && (
              <li className="flex gap-2 text-sm">
                <span className="font-bold text-brend">•</span> Omborda: {mahsulot.omborda} dona
              </li>
            )}
            {mahsulot.rang && (
              <li className="flex items-center gap-2 text-sm">
                <span className="font-bold text-brend">•</span> Rang:
                <span
                  className="inline-block h-4 w-4 rounded-full border border-chegara"
                  style={{ backgroundColor: mahsulot.rang }}
                />
              </li>
            )}
          </ul>

          <p className="mb-5 text-2xl font-extrabold text-brend">
            {narxFormat(narx)} so‘m
            {chegirmaBor && (
              <span className="ml-2 text-sm font-medium text-xira line-through">
                {narxFormat(mahsulot.narx)} so‘m
              </span>
            )}
          </p>

          <Tugma
            tur={tugabQolgan ? "ikkinchi" : savatdaSoni > 0 ? "yashil" : "asosiy"}
            onClick={() => onQosh(mahsulot.id)}
            disabled={tugabQolgan}
            className="w-full sm:w-auto sm:min-w-56"
          >
            {tugabQolgan
              ? "Omborda yo‘q"
              : savatdaSoni > 0
                ? `✓ Savatda (${savatdaSoni}) — yana qo‘shish`
                : "Savatga qo‘shish"}
          </Tugma>
        </div>
      </div>

      {oxshash.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-2xl font-bold">O‘xshash mahsulotlar</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {oxshash.map((m) => (
              <Kartochka
                key={m.id}
                mahsulot={m}
                onQosh={() => onQosh(m.id)}
                savatdaSoni={savat.filter((x) => String(x) === String(m.id)).length}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
