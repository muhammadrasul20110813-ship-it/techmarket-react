# TechMarket — dizayn tizimi

Bu fayl saytning yagona dizayn qoidasi. Yangi sahifa yoki komponent qo‘shishdan oldin shu yerdagi rang, o‘lcham va qoidalarga amal qilinadi.

## 1. Ranglar

| Nomi | Hex | Tailwind class | Qayerda ishlatiladi |
| --- | --- | --- | --- |
| Brend | `#1F6FEB` | `bg-brend`, `text-brend`, `border-brend` | Logo, asosiy tugma, narx, havolalar |
| Brend to‘q | `#1558C0` | `bg-brend-toq` | Asosiy tugma hover holati |
| Binafsha | `#7C3AED` | `bg-binafsha`, `text-binafsha` | Savat belgisi, tanlangan filtr, banner gradienti |
| Fon | `#F3F5F8` | `bg-fon` | Sahifa foni |
| Yuza | `#FFFFFF` | `bg-yuza` | Kartochka, header, panel |
| Matn | `#1F2328` | `text-matn` | Asosiy matn |
| Xira matn | `#57606A` | `text-xira` | Tavsif, ikkinchi darajali matn |
| Chegara | `#E2E8F0` | `border-chegara` | Ramkalar, ajratgichlar |
| Xato | `#DC2626` | `text-xato` | Forma xatolari |
| Muvaffaqiyat | `#16A34A` | `text-muvaffaqiyat`, `bg-muvaffaqiyat` | “Savatda”, tasdiqlangan holat |
| Ogohlantirish | `#F59E0B` | `bg-ogohlantirish` | “Mashhur” belgisi |

Boshqa rang ishlatilmaydi. Har bir yangi rang avval shu jadvalga qo‘shiladi, keyin `@theme` ga yoziladi.

## 2. Shrift

- Oilaviy shrift: `Segoe UI, system-ui, -apple-system, sans-serif` (`font-sans`).
- H1: 34px (telefonda 28px), `font-extrabold`, satr balandligi 1.2.
- H2 / bo‘lim sarlavhasi: 24px, `font-bold`.
- H3 / kartochka nomi: 18px, `font-bold`.
- Asosiy matn: 16px, satr balandligi 1.5.
- Kichik matn: 14px (`text-sm`), izohlar 12px (`text-xs`).

## 3. Oraliqlar

Faqat 4 ga karrali qiymatlar: `4, 8, 12, 16, 24, 32, 48, 64` px.
Tailwind’da bu `p-1 … p-16` (1 birlik = 4px). Tasodifiy `13px`, `27px` kabi qiymatlar ishlatilmaydi.

## 4. Burchaklar

- Tugma va input: 10px — `rounded-tugma`.
- Kartochka: 12px — `rounded-karta`.
- Katta blok (banner, panel): 18px — `rounded-blok`.
- Tabletka (pill): to‘liq yumaloq — `rounded-full`.

## 5. Tugmalar (`src/components/Tugma.jsx`)

- Balandligi kamida 44px (`min-h-11`) — barmoq bilan bosishga qulay.
- Asosiy: brend foni, oq matn (`tur="asosiy"`).
- Ikkinchi darajali: fon rangi, chegara, to‘q matn (`tur="ikkinchi"`).
- Xavfli amal (o‘chirish, tozalash): qizil (`tur="xavf"`).
- Banner ichida: oq fon, brend matn (`tur="oq"`).
- Tugma matni qisqa fe’l bilan boshlanadi: “Savatga”, “Buyurtma berish”.

## 6. Kartochka

- Oq fon, 1px chegara, 12px burchak, 16px ichki oraliq.
- Hover: `-translate-y-1` va yumshoq soya.
- Tarkibi: rasm → toifa → nom → tavsif → narx → tugma.
- Narx brend rangida va `font-extrabold`.

## 7. Telefon qoidalari

- Dizayn avval 390px ekrandan boshlanadi, keyin kattalashtiriladi.
- Katalog to‘ri: 1 ustun → 640px dan 2 ustun (`sm:`) → 1024px dan 4 ustun (`lg:`).
- Gorizontal scroll bo‘lmasligi kerak.
- Bosiladigan har bir element kamida 44×44px.
- Savat qatorida telefonda: nom birinchi qatorda, miqdor/summa/o‘chirish ikkinchi qatorda.
- Forma maydonlari `min-h-11`, klaviatura chiqqanda ham ko‘rinib turadi.
- Header telefonda markazlashadi va menyu qatorga o‘raladi.

## 8. Holatlar

- Xato matni: `text-xato`, `text-sm`, maydon ostida.
- Bo‘sh holat: shtrixli chegara (`border-dashed`), markazlashgan matn va harakat tugmasi.
- Yuklanish: rasmlar uchun `animate-pulse` skelet (ixtiyoriy).
