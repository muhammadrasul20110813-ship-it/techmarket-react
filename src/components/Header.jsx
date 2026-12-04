export default function Header({ savatSoni = 0 }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#" className="logo">TechMarket</a>
        <nav className="nav-menu">
          <a href="#" className="nav-link active">Bosh sahifa</a>
          <a href="#katalog" className="nav-link">Katalog</a>
          <a href="#kontakt" className="nav-link">Kontakt</a>
          <span className="savat-havola">
            Savat
            <span className="savat-badge">{savatSoni}</span>
          </span>
        </nav>
      </div>
    </header>
  );
}
