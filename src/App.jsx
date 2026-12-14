import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BoshSahifa from "./pages/BoshSahifa";
import Katalog from "./pages/Katalog";
import MahsulotSahifa from "./pages/MahsulotSahifa";
import SavatSahifa from "./pages/SavatSahifa";
import Buyurtma from "./pages/Buyurtma";
import AdminSahifa from "./pages/AdminSahifa";
import Aloqa from "./pages/Aloqa";
import Topilmadi from "./pages/Topilmadi";
import boshlangichMahsulotlar from "./mahsulotlar.json";

const SAVAT_KALITI = "techmarket-savat";
const MAHSULOT_KALITI = "techmarket-mahsulotlar";

function savatniYuklash() {
  try {
    const saqlangan = JSON.parse(localStorage.getItem(SAVAT_KALITI));
    return Array.isArray(saqlangan) ? saqlangan : [];
  } catch {
    return [];
  }
}

function mahsulotlarniYuklash() {
  try {
    const saqlangan = JSON.parse(localStorage.getItem(MAHSULOT_KALITI));
    if (Array.isArray(saqlangan)) {
      return saqlangan;
    }
  } catch {
    // buzilgan ma'lumot bo'lsa JSON fayldan boshlaymiz
  }
  return boshlangichMahsulotlar;
}

/* Komponentlar daraxti: App -> Header, Routes (sahifalar), Footer */
export default function App() {
  const [savat, setSavat] = useState(savatniYuklash);
  const [mahsulotlar, setMahsulotlar] = useState(mahsulotlarniYuklash);

  useEffect(() => {
    localStorage.setItem(SAVAT_KALITI, JSON.stringify(savat));
  }, [savat]);

  useEffect(() => {
    localStorage.setItem(MAHSULOT_KALITI, JSON.stringify(mahsulotlar));
  }, [mahsulotlar]);

  function savatgaQosh(id) {
    setSavat((eskiSavat) => [...eskiSavat, id]);
  }

  function savatdanKamaytir(id) {
    const joy = savat.indexOf(id);
    if (joy === -1) return;
    const nusxa = [...savat];
    nusxa.splice(joy, 1);
    setSavat(nusxa);
  }

  function savatdanOchirish(id) {
    setSavat((eskiSavat) => eskiSavat.filter((x) => x !== id));
  }

  function savatniTozalash() {
    setSavat([]);
  }

  function mahsulotQoshish(yangiMahsulot) {
    setMahsulotlar((eski) => [yangiMahsulot, ...eski]);
  }

  function mahsulotOchirish(id) {
    setMahsulotlar((eski) => eski.filter((m) => m.id !== id));
    setSavat((eski) => eski.filter((x) => x !== id));
  }

  function boshlangichgaQaytarish() {
    setMahsulotlar(boshlangichMahsulotlar);
    setSavat([]);
  }

  return (
    <>
      <Header savatSoni={savat.length} />

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-5">
        <Routes>
          <Route
            path="/"
            element={
              <BoshSahifa mahsulotlar={mahsulotlar} savat={savat} onQosh={savatgaQosh} />
            }
          />
          <Route
            path="/katalog"
            element={
              <Katalog mahsulotlar={mahsulotlar} savat={savat} onQosh={savatgaQosh} />
            }
          />
          <Route
            path="/mahsulot/:id"
            element={
              <MahsulotSahifa mahsulotlar={mahsulotlar} savat={savat} onQosh={savatgaQosh} />
            }
          />
          <Route
            path="/savat"
            element={
              <SavatSahifa
                savat={savat}
                mahsulotlar={mahsulotlar}
                onQosh={savatgaQosh}
                onKamaytir={savatdanKamaytir}
                onOchirish={savatdanOchirish}
                onTozalash={savatniTozalash}
              />
            }
          />
          <Route
            path="/buyurtma"
            element={<Buyurtma savat={savat} mahsulotlar={mahsulotlar} onTozalash={savatniTozalash} />}
          />
          <Route
            path="/admin"
            element={
              <AdminSahifa
                mahsulotlar={mahsulotlar}
                onQoshMahsulot={mahsulotQoshish}
                onOchirMahsulot={mahsulotOchirish}
                onTiklash={boshlangichgaQaytarish}
              />
            }
          />
          <Route path="/aloqa" element={<Aloqa />} />
          <Route path="*" element={<Topilmadi />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
