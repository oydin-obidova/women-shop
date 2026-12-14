# Women's shop

Ayollar uchun onlayn do'kon (React + Vite + Tailwind CSS 4).

Dizayn qoidalari: [DESIGN.md](DESIGN.md).
Rasmlarni almashtirish: [RASMLAR.md](RASMLAR.md).

## Imkoniyatlar
- Katalog: qidiruv, kategoriya chiplari, saralash (narx bo‘yicha, nom bo‘yicha);
- Sevimlilar: yurak belgisi bilan saqlash, alohida `/sevimlilar` sahifasi, header’da soni;
- Savat: rang va razmer bo‘yicha alohida qatorlar, `localStorage` da saqlanadi;
- Buyurtma: ism, telefon va manzil tekshiruvi, buyurtma raqami;
- Reyting: mahsulot sahifasida yulduz bilan baholash (brauzerda saqlanadi);
- Mahsulot rasmlari: WebP, 800px, `width`/`height` va lazy-load.

## Ishga tushirish
```
cd frontend
npm install
npm run dev
```
Production build: `npm run build`

Rasmlarni optimallashtirish: `npm run rasmlar` (batafsil: [RASMLAR.md](RASMLAR.md)).

Sayt GitHub Pages'da ham joylashadi: https://oydin-obidova.github.io/women-shop/
(`main` ga har push qilinganda `.github/workflows/deploy-pages.yml` avtomatik build va deploy qiladi.)

## Mahsulot qo'shish
`frontend/src/mahsulotlar.json` ga yozing, rasmni `frontend/rasmlar-asl/` ga joylab `npm run rasmlar` ni ishga tushiring:
```json
[
  {
    "id": 1,
    "nom": "Mahsulot nomi",
    "narx": 3900000,
    "kategoriya": "Kategoriya",
    "rasm": "fayl.webp",
    "tavsif": "Ixtiyoriy",
    "mashhur": true,
    "ranglar": [
      { "nom": "Qizil", "kod": "#b3123f" },
      { "nom": "Qora", "kod": "#1f1f1f" }
    ],
    "razmerlar": ["S", "M", "L", "XL"]
  }
]
```
- `narx` - so'mda, faqat raqam. Narxi yo'q mahsulotni savatga qo'shib bo'lmaydi.
- `ranglar` va `razmerlar` ixtiyoriy: bo'lmasa, tanlash joyi ko'rinmaydi.
- `ranglar[].kod` - rang namunasi uchun HEX kod (masalan `#b3123f`).
- Yulduzli baholar foydalanuvchi brauzerida saqlanadi (`localStorage`), JSON ga yozilmaydi.

## Rasmni almashtirish
Qisqasi: original fotosuratni `frontend/rasmlar-asl/` ga tashlang, `cd frontend && npm run rasmlar` ni ishga tushiring va `mahsulotlar.json` dagi `"rasm"` ni yangi `.webp` nomiga o'zgartiring.

To'liq yo'riqnoma (suratga olish talablari, mavjud rasmni almashtirish, tekshirish): [RASMLAR.md](RASMLAR.md).

## Aloqa
Telefon, Telegram havola va manzil `frontend/src/malumot.json` da. Bo‘sh qoldirilsa, saytda ko‘rinmaydi.
