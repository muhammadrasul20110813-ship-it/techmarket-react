# TechMarket — onlayn do‘kon (o‘quv loyihasi)

## Loyiha tuzilmasi
- `frontend/` (hozircha ildizdagi `src/`, `public/`, `index.html`) — Vite + React, JavaScript (TypeScript emas). UI, sahifalar, komponentlar.
- `backend/` — FastAPI (Python) + SQLModel. API va PostgreSQL (Neon) bilan ishlaydi.
- `netlify.toml` — frontend deploy sozlamasi.

## Frontend qoidalari
- Komponentlar `src/components/`, sahifalar `src/pages/`, har biri alohida faylda.
- Rasmlar `public/rasmlar/` da, boshlang‘ich ma’lumotlar `src/mahsulotlar.json` da.
- Matnlar o‘zbek tilida (lotin), narxlar so‘mda: `3 900 000 so‘m`.
- Dizayn — `DESIGN.md` bo‘yicha (Tailwind CSS 4, ranglar `src/index.css` dagi `@theme` da).
- Narx, manzil va telefonni o‘ylab topma: men bermagan bo‘lsam, so‘ra.
- `npm run dev` ni o‘zing ishga tushirma: men o‘zim ishga tushiraman.

## Backend qoidalari
- Backend kodi faqat `backend/` papkasida.
- **Backend vazifasida `frontend/` (`src/`, `public/`) fayllariga tegma.**
- Sirlar (`DATABASE_URL`, parol, token) faqat `backend/.env` da; `.env` ni git’ga qo‘shma.
- Ishga tushirish: `cd backend && .venv\Scripts\activate && uvicorn main:app --reload` (venvni oldin yaratish kerak).
