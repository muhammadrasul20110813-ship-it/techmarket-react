import { Link } from "react-router";

/* DESIGN.md: tugma qoidasi bir joyda. Rang o'zgarsa faqat shu fayl o'zgaradi. */
const TURLAR = {
  asosiy: "bg-brend text-white hover:bg-brend-toq",
  ikkinchi:
    "border border-chegara bg-fon text-matn hover:border-brend hover:text-brend",
  xavf: "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100",
  oq: "bg-white text-brend hover:-translate-y-0.5 hover:shadow-lg",
  yashil: "bg-[#15803D] text-white hover:bg-[#166534]",
};

const ASOSIY_SINF =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-tugma px-5 py-2.5 text-sm font-bold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50";

export default function Tugma({
  tur = "asosiy",
  tola = false,
  className = "",
  to,
  type = "button",
  children,
  ...qolgan
}) {
  const sinf = [
    ASOSIY_SINF,
    TURLAR[tur] || TURLAR.asosiy,
    tola ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link to={to} className={sinf} {...qolgan}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={sinf} {...qolgan}>
      {children}
    </button>
  );
}
