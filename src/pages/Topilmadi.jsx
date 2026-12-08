import { Link } from "react-router";

export default function Topilmadi() {
  return (
    <section className="section">
      <div className="savat-bosh topilmadi-sahifa">
        <p className="topilmadi-kod">404</p>
        <h2 className="section-title">Sahifa topilmadi</h2>
        <p>Siz qidirgan sahifa mavjud emas yoki ko‘chirilgan.</p>
        <Link to="/" className="admin-tugma">
          Bosh sahifaga qaytish
        </Link>
      </div>
    </section>
  );
}
