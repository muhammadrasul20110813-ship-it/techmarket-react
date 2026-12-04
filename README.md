# TechMarket — React onlayn do‘koni

31–32-mavzu amaliy mashg‘uloti: 30-mavzuda yaratilgan `online-dokon` sayti **Vite + React** ga ko‘chirilgan. Savat, qidiruv va toifa filtri React state yordamida ishlaydi.

## Texnologiyalar

- React 19
- Vite 6
- JavaScript (JSX), oddiy CSS

## Komponentlar

| Komponent | Vazifasi |
|-----------|----------|
| `Header` | Sayt sarlavhasi va navigatsiya |
| `Banner` | `sarlavha` va `matn` propslari bilan bosh banner |
| `Toifalar` | `toifalar` propsi asosida kategoriya tugmalari |
| `Filtr` | `qidiruv` va `toifa` state’lari bilan qidiruv maydoni hamda filtr tugmalari |
| `Kartochka` | `mahsulot` propsi, `onQosh` funksiyasi va savatdagi soni |
| `Footer` | Sayt pastki qismi |

Mahsulotlar `src/mahsulotlar.json` faylidan olinadi va `App` komponentida `Kartochka` ga props orqali uzatiladi.

## Imkoniyatlar

- **Savat:** “Savatga” bosilganda mahsulot id’si state’ga qo‘shiladi, `Header` dagi son avtomatik yangilanadi.
- **Saqlash:** savat `localStorage` da saqlanadi — sahifa yangilansa ham yo‘qolmaydi.
- **Qidiruv:** mahsulot nomi bo‘yicha, katta-kichik harf farqisiz filtrlaydi.
- **Toifa filtri:** “Hammasi” va mahsulot toifalari bo‘yicha tugmalar; tanlangani binafsha rangda.
- **Birgalikda:** qidiruv va toifa bir vaqtda ishlaydi; natija bo‘lmasa “Hech narsa topilmadi” xabari chiqadi.
- **Savat belgisi:** savatga qo‘shilgan kartochkada “✓ Savatda (N)” ko‘rinadi.

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:5173` manzilini oching.

## Build

```bash
npm run build
```

Natija `dist/` papkasida hosil bo‘ladi.

## Tuzilma

```
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── rasmlar/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── mahsulotlar.json
    └── components/
        ├── Header.jsx
        ├── Banner.jsx
        ├── Toifalar.jsx
        ├── Filtr.jsx
        ├── Kartochka.jsx
        └── Footer.jsx
```

## Muallif

Ahmadaliyev Muhammadrasul
