import { Link, NavLink } from "react-router";

const navSinf = ({ isActive }) =>
  [
    "inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-semibold transition",
    isActive
      ? "bg-brend text-white"
      : "text-xira hover:bg-brend/10 hover:text-brend-toq",
  ].join(" ");

export default function Header({ savatSoni = 0 }) {
  return (
    <header className="sticky top-0 z-50 bg-yuza shadow-yumshoq">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 px-4 py-3 sm:flex-row sm:justify-between sm:gap-4 sm:px-5 sm:py-4">
        <Link
          to="/"
          className="text-xl font-extrabold tracking-tight text-brend sm:text-2xl"
        >
          TechMarket
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-1">
          <NavLink to="/" end className={navSinf}>
            Bosh sahifa
          </NavLink>
          <NavLink to="/katalog" className={navSinf}>
            Katalog
          </NavLink>
          <NavLink to="/admin" className={navSinf}>
            Admin
          </NavLink>
          <NavLink to="/aloqa" className={navSinf}>
            Aloqa
          </NavLink>

          <Link
            to="/savat"
            className="ml-1 inline-flex min-h-11 items-center gap-2 rounded-lg bg-binafsha/10 px-3 py-2 text-sm font-bold text-binafsha transition hover:bg-binafsha/20"
          >
            Savat
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-binafsha px-1.5 text-xs font-extrabold leading-none text-white">
              {savatSoni}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
