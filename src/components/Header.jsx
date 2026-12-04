export default function Header({ savatSoni = 0, sahifa, setSahifa }) {
  const sahifalar = [
    { id: "bosh", nom: "Bosh sahifa" },
    { id: "katalog", nom: "Katalog" },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button type="button" className="logo logo-btn" onClick={() => setSahifa("bosh")}>
          TechMarket
        </button>

        <nav className="nav-menu">
          {sahifalar.map((s) => (
            <button
              key={s.id}
              type="button"
              className={sahifa === s.id ? "nav-link active" : "nav-link"}
              onClick={() => setSahifa(s.id)}
            >
              {s.nom}
            </button>
          ))}

          <button
            type="button"
            className={sahifa === "admin" ? "nav-link active" : "nav-link"}
            onClick={() => setSahifa("admin")}
          >
            Admin
          </button>

          <button type="button" className="savat-havola" onClick={() => setSahifa("savat")}>
            Savat
            <span className="savat-badge">{savatSoni}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
