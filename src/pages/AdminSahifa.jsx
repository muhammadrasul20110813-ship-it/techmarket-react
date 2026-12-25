import { useState } from "react";
import Tugma from "../components/Tugma";
import { narxFormat, yakuniyNarx } from "../utils";

// Login va parol ochiq matnda kodda ham, sahifada ham saqlanmaydi:
// faqat tuz bilan xeshlangan (SHA-256) tekshiruv qiymati turadi.
// Real productionda bu tekshiruv backend tomonidan bajarilishi kerak.
const KIRISH_TUZI = "techmarket-admin-v1";
const KIRISH_XESH =
  "7dda23cae11531a49acaaba34aab5c4eefd4665d03fb1f142369a82107cea30b";
const SESSION_KALITI = "techmarket-admin";

async function kirishXeshi(login, parol) {
  const baytlar = new TextEncoder().encode(`${KIRISH_TUZI}:${login}:${parol}`);
  const xesh = await crypto.subtle.digest("SHA-256", baytlar);
  return Array.from(new Uint8Array(xesh))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const BOSH_FORMA = {
  nomi: "",
  toifa: "",
  narx: "",
  rasm: "🛍️",
  tavsif: "",
  rang: "#1F6FEB",
  izoh: "",
  brend: "",
  kafolat: "",
  chegirma: "",
  omborda: "10",
  yangi: false,
  mashhur: false,
};

const MATN_MAYDONLARI = [
  ["Nomi *", "nomi", "text", "Masalan: Nova X13"],
  ["Toifa *", "toifa", "text", "Masalan: Smartfonlar"],
  ["Narx (so‘m) *", "narx", "number", "0"],
  ["Rasm (emoji yoki yo‘l)", "rasm", "text", "🛍️"],
  ["Tavsif", "tavsif", "text", "Qisqa tavsif"],
  ["Brend", "brend", "text", "Masalan: Samsung"],
  ["Kafolat", "kafolat", "text", "Masalan: 12 oy"],
  ["Izoh", "izoh", "text", "Qo‘shimcha izoh"],
  ["Chegirma (%)", "chegirma", "number", "0"],
  ["Omborda (dona)", "omborda", "number", "10"],
];

const MAYDON_SINF =
  "min-h-11 w-full rounded-tugma border border-chegara bg-fon px-3 py-2.5 text-sm text-matn outline-none transition focus:border-brend focus:ring-2 focus:ring-brend/30";
const YORLIQ_SINF = "text-sm font-semibold text-xira";

export default function AdminSahifa({
  mahsulotlar,
  onQoshMahsulot,
  onOchirMahsulot,
  onTiklash,
}) {
  const [kirgan, setKirgan] = useState(
    () => localStorage.getItem(SESSION_KALITI) === "1"
  );
  const [login, setLogin] = useState("");
  const [parol, setParol] = useState("");
  const [xato, setXato] = useState("");
  const [forma, setForma] = useState(BOSH_FORMA);
  const [formaXato, setFormaXato] = useState("");
  const [xabar, setXabar] = useState("");

  async function kirish(e) {
    e.preventDefault();
    if ((await kirishXeshi(login.trim(), parol)) === KIRISH_XESH) {
      localStorage.setItem(SESSION_KALITI, "1");
      setKirgan(true);
      setXato("");
      setLogin("");
      setParol("");
    } else {
      setXato("Login yoki parol noto‘g‘ri.");
    }
  }

  function chiqish() {
    localStorage.removeItem(SESSION_KALITI);
    setKirgan(false);
  }

  function ozgartir(kalit, qiymat) {
    setForma((eski) => ({ ...eski, [kalit]: qiymat }));
  }

  function qoshish(e) {
    e.preventDefault();

    if (!forma.nomi.trim() || !forma.toifa.trim() || !forma.narx) {
      setFormaXato("Nomi, toifa va narxni to‘ldiring.");
      return;
    }

    if (Number(forma.narx) <= 0) {
      setFormaXato("Narx 0 dan katta bo‘lishi kerak.");
      return;
    }

    const id =
      forma.nomi
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Date.now().toString(36);

    onQoshMahsulot({
      id,
      nomi: forma.nomi.trim(),
      toifa: forma.toifa.trim(),
      narx: Number(forma.narx),
      rasm: forma.rasm.trim() || "🛍️",
      tavsif: forma.tavsif.trim(),
      rang: forma.rang,
      izoh: forma.izoh.trim(),
      brend: forma.brend.trim(),
      kafolat: forma.kafolat.trim(),
      chegirma: Number(forma.chegirma) || 0,
      omborda: forma.omborda === "" ? 10 : Number(forma.omborda),
      yangi: forma.yangi,
      mashhur: forma.mashhur,
    });

    setForma(BOSH_FORMA);
    setFormaXato("");
    setXabar(`“${forma.nomi}” katalogga qo‘shildi.`);
  }

  function eksport() {
    const blob = new Blob([JSON.stringify(mahsulotlar, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const havola = document.createElement("a");
    havola.href = url;
    havola.download = "mahsulotlar.json";
    havola.click();
    URL.revokeObjectURL(url);
  }

  if (!kirgan) {
    return (
      <section className="my-8">
        <div className="max-w-xl rounded-blok border border-chegara bg-yuza p-5 shadow-yumshoq sm:p-6">
          <h1 className="mb-2 text-2xl font-bold">Admin kirish</h1>
          <p className="mb-4 text-sm text-xira">
            Admin panelga kirish uchun login va parolingizni kiriting.
          </p>

          <form className="grid gap-3" onSubmit={kirish}>
            <label htmlFor="admin-login" className={YORLIQ_SINF}>
              Login
            </label>
            <input
              id="admin-login"
              type="text"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              autoComplete="username"
              className={MAYDON_SINF}
            />
            <label htmlFor="admin-parol" className={YORLIQ_SINF}>
              Parol
            </label>
            <input
              id="admin-parol"
              type="password"
              value={parol}
              onChange={(e) => setParol(e.target.value)}
              autoComplete="current-password"
              className={MAYDON_SINF}
            />
            <p className="min-h-[1.2em] text-sm font-semibold text-xato">{xato}</p>
            <div className="flex flex-wrap gap-2">
              <Tugma type="submit">Kirish</Tugma>
            </div>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="my-8">
      <div className="rounded-blok border border-chegara bg-yuza p-5 shadow-yumshoq sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">Admin panel</h1>
          <Tugma tur="ikkinchi" onClick={chiqish}>
            Chiqish
          </Tugma>
        </div>

        <form className="grid gap-3 sm:grid-cols-2" onSubmit={qoshish}>
          {MATN_MAYDONLARI.map(([yorliq, kalit, tur, misol]) => (
            <div className="contents" key={kalit}>
              <label htmlFor={`admin-${kalit}`} className={YORLIQ_SINF}>
                {yorliq}
              </label>
              <input
                id={`admin-${kalit}`}
                type={tur}
                value={forma[kalit]}
                placeholder={misol}
                onChange={(e) => ozgartir(kalit, e.target.value)}
                min={tur === "number" ? "0" : undefined}
                className={MAYDON_SINF}
              />
            </div>
          ))}

          <label htmlFor="admin-rang" className={YORLIQ_SINF}>
            Rang
          </label>
          <input
            id="admin-rang"
            type="color"
            value={forma.rang}
            onChange={(e) => ozgartir("rang", e.target.value)}
            className="h-11 w-full cursor-pointer rounded-tugma border border-chegara bg-fon p-1"
          />

          <div className="flex flex-wrap items-center gap-4 text-sm sm:col-span-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={forma.yangi}
                onChange={(e) => ozgartir("yangi", e.target.checked)}
                className="h-4 w-4 accent-brend"
              />
              Yangi mahsulot
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={forma.mashhur}
                onChange={(e) => ozgartir("mashhur", e.target.checked)}
                className="h-4 w-4 accent-brend"
              />
              Mashhur (bosh sahifada)
            </label>
          </div>

          <p className="min-h-[1.2em] text-sm font-semibold text-xato sm:col-span-2">
            {formaXato}
          </p>

          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <Tugma type="submit">Mahsulot qo‘shish</Tugma>
            <Tugma tur="ikkinchi" onClick={eksport}>
              JSON eksport
            </Tugma>
            <Tugma tur="ikkinchi" onClick={onTiklash}>
              Boshlang‘ich holatga qaytarish
            </Tugma>
          </div>
        </form>

        {xabar && (
          <p className="mt-3 rounded-tugma bg-muvaffaqiyat/10 px-3.5 py-2.5 font-semibold text-green-700">
            {xabar}
          </p>
        )}
      </div>

      <div className="mt-5 rounded-blok border border-chegara bg-yuza p-5 shadow-yumshoq sm:p-6">
        <h2 className="mb-3 text-lg font-bold">
          Mahsulotlar ({mahsulotlar.length})
        </h2>
        <div className="grid gap-2.5">
          {mahsulotlar.map((m) => (
            <div
              className="flex items-center gap-3 rounded-karta border border-chegara bg-yuza p-3.5"
              key={m.id}
            >
              <span className="text-2xl">{m.rasm}</span>
              <span className="min-w-0 flex-1 font-semibold">
                {m.nomi}
                <small className="block text-xs font-medium text-xira">
                  {m.toifa} • {narxFormat(yakuniyNarx(m))} so‘m
                </small>
              </span>
              <button
                type="button"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-tugma border border-chegara bg-fon text-sm font-bold text-xira transition hover:bg-red-50 hover:text-red-700"
                onClick={() => onOchirMahsulot(m.id)}
                title="Mahsulotni o‘chirish"
                aria-label={`${m.nomi} ni o‘chirish`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
