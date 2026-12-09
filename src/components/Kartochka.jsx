import { Link } from "react-router";
import { narxFormat, yakuniyNarx } from "../utils";
import Tugma from "./Tugma";

/* Bitta mahsulotni props orqali oladi va kartochkani ko'rsatadi */
export default function Kartochka({ mahsulot, onQosh, savatdaSoni = 0 }) {
  const rasmRasmMi = mahsulot.rasm && mahsulot.rasm.includes("/");
  const narx = yakuniyNarx(mahsulot);
  const chegirmaBor = narx < mahsulot.narx;
  const tugabQolgan = Number(mahsulot.omborda) === 0;

  const tugmaMatni = tugabQolgan
    ? "Omborda yo‘q"
    : savatdaSoni > 0
      ? `✓ Savatda (${savatdaSoni})`
      : "Savatga";

  return (
    <article className="flex h-full flex-col justify-between rounded-karta border border-chegara bg-yuza p-4 shadow-yumshoq transition duration-200 hover:-translate-y-1 hover:shadow-kutarish">
      <Link to={`/mahsulot/${mahsulot.id}`} className="block text-inherit">
        <div className="relative mb-4 flex h-40 items-center justify-center overflow-hidden rounded-tugma bg-gradient-to-br from-[#E8F0FE] to-[#EDE9FE] text-4xl">
          <div className="absolute left-2 top-2 z-10 flex flex-wrap gap-1.5">
            {mahsulot.yangi && (
              <span className="rounded-full bg-[#15803D] px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white">
                Yangi
              </span>
            )}
            {mahsulot.mashhur && (
              <span className="rounded-full bg-ogohlantirish px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-matn">
                🔥 Mashhur
              </span>
            )}
          </div>

          {mahsulot.rang && (
            <span
              className="absolute right-2 top-2 z-10 h-4 w-4 rounded-full border-2 border-white shadow"
              style={{ backgroundColor: mahsulot.rang }}
              aria-hidden="true"
            />
          )}

          {rasmRasmMi ? (
            <img
              src={mahsulot.rasm}
              alt={mahsulot.nomi}
              width="400"
              height="300"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <span aria-hidden="true">{mahsulot.rasm}</span>
          )}
        </div>

        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-xira">
          {mahsulot.toifa}
          {mahsulot.brend ? ` • ${mahsulot.brend}` : ""}
        </p>
        <h3 className="mb-2 text-lg font-bold leading-snug">{mahsulot.nomi}</h3>

        {mahsulot.izoh && (
          <p className="mb-2 text-xs italic text-brend">{mahsulot.izoh}</p>
        )}
        <p className="mb-3 text-sm text-xira">{mahsulot.tavsif}</p>

        {mahsulot.kafolat && (
          <p className="mb-3 text-xs text-xira">Kafolat: {mahsulot.kafolat}</p>
        )}
      </Link>

      <div>
        <p className="mb-3 text-xl font-extrabold text-brend">
          {narxFormat(narx)} so‘m
          {chegirmaBor && (
            <span className="ml-2 text-sm font-medium text-xira line-through">
              {narxFormat(mahsulot.narx)}
            </span>
          )}
        </p>

        <Tugma
          tola
          tur={tugabQolgan ? "ikkinchi" : savatdaSoni > 0 ? "yashil" : "asosiy"}
          onClick={onQosh}
          disabled={tugabQolgan}
        >
          {tugmaMatni}
        </Tugma>
      </div>
    </article>
  );
}
