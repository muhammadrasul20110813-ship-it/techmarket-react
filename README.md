# TechMarket — onlayn do‘kon (React)

TechMarket — Vite + React asosida yaratilgan o‘quv onlayn do‘kon loyihasi. Loyiha katalog, qidiruv, mahsulot sahifasi, savat va buyurtma formasini o‘z ichiga oladi.

## Jonli sayt

- Sayt: https://muhammadrasul20110813-ship-it.github.io/online-dokon/react/
- Repo: https://github.com/muhammadrasul20110813-ship-it/techmarket-react

## Imkoniyatlar

- Bosh sahifa: banner, toifalar, mashhur mahsulotlar.
- Katalog: nom bo‘yicha qidiruv va toifa filtri.
- Mahsulot sahifasi: `/mahsulot/:id` (rasm, narx, tavsif, “Savatga”).
- Savat: miqdorni o‘zgartirish, o‘chirish, jami summa, `localStorage` saqlash.
- Buyurtma: ism/telefon/manzil tekshiruvi (`+998` + 9 raqam), `console.log`, savatni tozalash.
- Admin: demo kirish, mahsulot qo‘shish/o‘chirish, JSON eksport.

## Texnologiyalar

- React 19, React Router 8
- Vite 6
- Tailwind CSS 4
- JavaScript (JSX)

## Ishga tushirish

```bash
npm install
npm run build
npm run preview
```

`npm run dev` ni siz o‘zingiz ishga tushirasiz.

## Deploy

- GitHub Pages uchun build: `npm run build -- --base=/online-dokon/react/`
- Netlify sozlamasi: `netlify.toml` (`npm run build`, `publish = dist`, SPA redirect)
