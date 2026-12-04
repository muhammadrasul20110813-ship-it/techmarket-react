# TechMarket — React onlayn do‘koni

31-mavzu amaliy mashg‘uloti: 30-mavzuda yaratilgan `online-dokon` sayti **Vite + React** ga ko‘chirilgan.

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
| `Kartochka` | `mahsulot` propsi bilan bitta mahsulot kartasi |
| `Footer` | Sayt pastki qismi |

Mahsulotlar `src/mahsulotlar.json` faylidan olinadi va `App` komponentida `Kartochka` ga props orqali uzatiladi.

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
        ├── Kartochka.jsx
        └── Footer.jsx
```

## Muallif

Ahmadaliyev Muhammadrasul
