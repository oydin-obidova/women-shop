# Women's shop

Ayollar uchun onlayn do‘kon (React + Vite).

## Ishga tushirish
```
cd frontend
npm install
npm run dev
```
Production build: `npm run build`

Sayt GitHub Pages'da ham joylashadi: https://oydin-obidova.github.io/women-shop/
(`main` ga har push qilinganda `.github/workflows/deploy-pages.yml` avtomatik build va deploy qiladi.)

## Mahsulot qo'shish
`frontend/src/mahsulotlar.json` ga yozing, rasmni `frontend/public/rasmlar/` ga joylang:
```json
[
  {
    "id": 1,
    "nom": "Mahsulot nomi",
    "narx": 3900000,
    "kategoriya": "Kategoriya",
    "rasm": "fayl.jpg",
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
1. Yangi fotosuratni `frontend/public/rasmlar/` papkasiga tashlang.
2. Fayl nomi eskisi bilan bir xil bo'lsa (`atlas-koylak.jpg`), kodni o'zgartirish shart emas - shunchaki eskisini ustiga yozing.
3. Boshqa nom bersangiz, `mahsulotlar.json` dagi `"rasm"` qiymatini yangi nomga o'zgartiring.
4. Tavsiya: JPG, taxminan 800x1000 piksel, har bir fayl 300 KB dan oshmasin (sayt tez ochilishi uchun).

## Aloqa
Telefon, Telegram havola va manzil `frontend/src/malumot.json` da. Bo‘sh qoldirilsa, saytda ko‘rinmaydi.
