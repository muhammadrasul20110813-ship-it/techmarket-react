# TechMarket backend (36–37-mavzu)

FastAPI + Pydantic (`BaseModel`/`Field`) + SQLModel + PostgreSQL (Neon, `psycopg`).

## Ishga tushirish

```bash
cd backend
py -3.12 -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
# .env yarating (namuna: .env.example) va DATABASE_URL ni qo'ying
uvicorn main:app --reload
```

Server: http://127.0.0.1:8000 · Hujjatlar (Swagger): http://127.0.0.1:8000/docs

## Testlar

```bash
pip install -r requirements-dev.txt
pytest -q
```

7 ta test 36–37-mavzu talablarini (modellar/FK, seed takrorlanmasligi, filtrlar, 404/422 validatsiyalar, buyurtma atomikligi) izolyatsiyalangan bazada tekshiradi.

## Asosiy endpointlar

| Metod | Yo‘l | Vazifa |
| --- | --- | --- |
| GET | `/mahsulotlar` | Barcha mahsulotlar; `?toifa=Noutbuklar`, `?toifa_id=1`, `?mashhur=true`, `?max_narx=...` filtrlari |
| GET | `/mahsulotlar/{id}` | Bitta mahsulot; topilmasa `404` (`HTTPException`, maxsus xabar) |
| POST | `/mahsulotlar` | Yangi mahsulot (`201`); `nomi` ≥ 2 belgi, `narx` > 0, `toifa_id` > 0; toifa topilmasa `404 "Toifa topilmadi"` |
| PATCH / DELETE | `/mahsulotlar/{id}` | Yangilash / o‘chirish |
| GET | `/toifalar` | Barcha toifalar ro‘yxati |
| GET | `/toifalar/{id}/mahsulotlar` | Bitta toifadagi mahsulotlar |
| GET / POST | `/mijozlar`, `/buyurtmalar` | Mijozlar va buyurtmalar (JADVAL bilan ishlaydi) |

## Ma’lumotlar bazasi

- `models.py` da 5 ta `table=True` sinf: `Toifa`, `Mahsulot`, `Mijoz`, `Buyurtma`, `BuyurtmaQatori`; 4 ta `foreign_key`.
- `boshlangich.py` faqat bazada mahsulot bo‘lmaganda `boshlangich.json` dan 5 toifa va 10 mahsulot yozadi (qayta ishga tushirganda takrorlanmaydi).
- `.env` (va `.venv`) git’ga kirmaydi; faqat `.env.example` namuna sifatida saqlanadi.

## JOIN haqida bir gap

`JOIN` ikki jadvalni umumiy `foreign_key` (`mahsulot.toifa_id = toifa.id`) bo‘yicha birlashtirib, har bir mahsulotga uning toifa nomini qo‘shib chiqaradi:

```sql
SELECT m.id, m.nomi, m.narx, t.nomi AS toifa
FROM mahsulot m
JOIN toifa t ON m.toifa_id = t.id
ORDER BY m.id;
```

## Skrinshotlar

`../screenshots/docs-post-201.jpeg` — `/docs` da POST 201  
`../screenshots/docs-post-422.jpeg` — `/docs` da noto‘g‘ri POST 422  
`../screenshots/neon-jadvalar.jpeg` — Neon PostgreSQL jadvallari va ma’lumotlari  
`../screenshots/neon-join.jpeg` — JOIN SQL so‘rovi va natijasi
