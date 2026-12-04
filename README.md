# TechMarket — to‘liq onlayn do‘kon (React)

30–32-mavzularda yaratilgan TechMarket sayti bitta **Vite + React** loyihasiga birlashtirilgan. Saytda mahsulotlar katalogi, qidiruv, toifa filtri, savat va admin panel bor.

## Texnologiyalar

- React 19, Vite 6
- JavaScript (JSX), oddiy CSS
- Ma’lumotlar: `localStorage` (savat va admin qo‘shgan mahsulotlar)

## Sahifalar

| Sahifa | Imkoniyatlari |
|--------|---------------|
| **Bosh sahifa** | Banner, toifalar, faqat `mashhur: true` mahsulotlar |
| **Katalog** | Barcha mahsulotlar, qidiruv va toifa filtri birgalikda |
| **Savat** | `× miqdor`, ✕ o‘chirish, jami summa, savatni tozalash |
| **Admin** | Login, mahsulot qo‘shish, o‘chirish, JSON eksport |

## Komponentlar

| Komponent | Vazifasi |
|-----------|----------|
| `Header` | Navigatsiya va savatdagi mahsulotlar soni |
| `Banner` | `sarlavha`, `matn`, `onXarid` propslari |
| `Toifalar` | `toifalar` propsi; bosilganda katalogga filtr bilan o‘tadi |
| `Filtr` | `qidiruv` va `toifa` state’lari bilan qidiruv hamda filtr tugmalari |
| `Kartochka` | Mahsulot kartasi: narx, chegirma, brend, kafolat, ombor, belgilar |
| `SavatSahifa` | Savatdagi mahsulotlarni guruhlab ko‘rsatadi |
| `AdminSahifa` | Kirish, mahsulot qo‘shish/o‘chirish va eksport |
| `Footer` | Sayt pastki qismi |

## Imkoniyatlar

- **Savat:** “Savatga” bosilganda son headerdа darhol yangilanadi.
- **Saqlash:** savat va mahsulotlar `localStorage` da saqlanadi — sahifa yangilansa yo‘qolmaydi.
- **Qidiruv:** mahsulot nomi bo‘yicha, katta-kichik harf farqisiz.
- **Toifa filtri:** tanlangan tugma binafsha rangda; qidiruv bilan birga ishlaydi.
- **Natija yo‘q:** “Hech narsa topilmadi” xabari chiqadi.
- **Chegirma:** eski narx chizilgan holda, yangi narx alohida ko‘rsatiladi.
- **Belgilar:** “Yangi” va “🔥 Mashhur”.
- **Ombor:** `omborda: 0` bo‘lsa tugma o‘chiriladi (“Omborda yo‘q”).
- **Admin:** mahsulot qo‘shish (rang, izoh, brend, kafolat, chegirma, ombor, yangi, mashhur), o‘chirish, JSON eksport.

## Admin kirish

- Login: `muhammadrasul20110813`
- Parol: `admin123`

> Diqqat: bu demo admin, ma’lumotlar faqat brauzerda saqlanadi. Haqiqiy himoya uchun backend va server autentifikatsiyasi kerak.

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:5173` ni oching.

## Build

```bash
npm run build
```

Natija `dist/` papkasida.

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
    ├── utils.js
    └── components/
        ├── Header.jsx
        ├── Banner.jsx
        ├── Toifalar.jsx
        ├── Filtr.jsx
        ├── Kartochka.jsx
        ├── SavatSahifa.jsx
        ├── AdminSahifa.jsx
        └── Footer.jsx
```

## Muallif

Ahmadaliyev Muhammadrasul
