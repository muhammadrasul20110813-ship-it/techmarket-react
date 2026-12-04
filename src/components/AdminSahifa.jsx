import { useState } from "react";
import { narxFormat, yakuniyNarx } from "../utils";

const ADMIN_LOGIN = "muhammadrasul20110813";
const ADMIN_PAROL = "admin123";
const SESSION_KALITI = "techmarket-admin";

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

  function kirish(e) {
    e.preventDefault();
    if (login.trim() === ADMIN_LOGIN && parol === ADMIN_PAROL) {
      localStorage.setItem(SESSION_KALITI, "1");
      setKirgan(true);
      setXato("");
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
      <section className="section">
        <div className="admin-karta admin-kirish">
          <h2 className="section-title">Admin kirish</h2>
          <p className="admin-eslatma">
            Demo admin: login <b>{ADMIN_LOGIN}</b>, parol <b>{ADMIN_PAROL}</b>.
            Bu himoya faqat namoyish uchun — haqiqiy do‘kon uchun backend kerak.
          </p>

          <form className="admin-forma" onSubmit={kirish}>
            <label htmlFor="admin-login">Login</label>
            <input
              id="admin-login"
              type="text"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              autoComplete="username"
            />

            <label htmlFor="admin-parol">Parol</label>
            <input
              id="admin-parol"
              type="password"
              value={parol}
              onChange={(e) => setParol(e.target.value)}
              autoComplete="current-password"
            />

            <p className="admin-xato">{xato}</p>

            <div className="admin-harakatlar">
              <button type="submit" className="admin-tugma">
                Kirish
              </button>
            </div>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="admin-karta">
        <div className="admin-sarlavha-qator">
          <h2 className="section-title">Admin panel</h2>
          <button type="button" className="admin-tugma ikkinchi" onClick={chiqish}>
            Chiqish
          </button>
        </div>

        <p className="admin-eslatma">
          Mahsulotlar brauzer xotirasida saqlanadi. JSON eksport qilib, katalog
          ma’lumotlarini zaxiralash mumkin.
        </p>

        <form className="admin-forma" onSubmit={qoshish}>
          {MATN_MAYDONLARI.map(([yorliq, kalit, tur, misol]) => (
            <div className="admin-maydon" key={kalit}>
              <label htmlFor={`admin-${kalit}`}>{yorliq}</label>
              <input
                id={`admin-${kalit}`}
                type={tur}
                value={forma[kalit]}
                placeholder={misol}
                onChange={(e) => ozgartir(kalit, e.target.value)}
                min={tur === "number" ? "0" : undefined}
              />
            </div>
          ))}

          <div className="admin-maydon">
            <label htmlFor="admin-rang">Rang</label>
            <input
              id="admin-rang"
              type="color"
              value={forma.rang}
              onChange={(e) => ozgartir("rang", e.target.value)}
            />
          </div>

          <div className="belgi-qatori">
            <label>
              <input
                type="checkbox"
                checked={forma.yangi}
                onChange={(e) => ozgartir("yangi", e.target.checked)}
              />
              Yangi mahsulot
            </label>
            <label>
              <input
                type="checkbox"
                checked={forma.mashhur}
                onChange={(e) => ozgartir("mashhur", e.target.checked)}
              />
              Mashhur (bosh sahifada)
            </label>
          </div>

          <p className="admin-xato">{formaXato}</p>

          <div className="admin-harakatlar">
            <button type="submit" className="admin-tugma">
              Mahsulot qo‘shish
            </button>
            <button type="button" className="admin-tugma ikkinchi" onClick={eksport}>
              JSON eksport
            </button>
            <button type="button" className="admin-tugma ikkinchi" onClick={onTiklash}>
              Boshlang‘ich holatga qaytarish
            </button>
          </div>
        </form>

        {xabar && <p className="admin-muvaffaqiyat">{xabar}</p>}
      </div>

      <div className="admin-karta admin-royxat-karta">
        <h3 className="admin-royxat-sarlavha">Mahsulotlar ({mahsulotlar.length})</h3>

        <div className="admin-royxat">
          {mahsulotlar.map((m) => (
            <div className="admin-satr" key={m.id}>
              <span className="admin-satr-emoji">{m.rasm}</span>
              <span className="admin-satr-nomi">
                {m.nomi}
                <small>
                  {m.toifa} • {narxFormat(yakuniyNarx(m))} so‘m
                  {m.omborda !== undefined ? ` • ${m.omborda} dona` : ""}
                </small>
              </span>
              <button
                type="button"
                className="savat-ochirish"
                onClick={() => onOchirMahsulot(m.id)}
                title="Mahsulotni o‘chirish"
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
