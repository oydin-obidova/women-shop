# Women's shop

Ayollar uchun onlayn do‘kon (React + Vite).

## Ishga tushirish
```
cd frontend
npm install
npm run dev
```
Production build: `npm run build`

## Mahsulot qo‘shish
`frontend/src/mahsulotlar.json` ga yozing, rasmni `frontend/public/rasmlar/` ga joylang:
```json
[
  { "id": 1, "nom": "Mahsulot nomi", "narx": 3900000, "kategoriya": "Kategoriya", "rasm": "fayl.jpg", "tavsif": "Ixtiyoriy" }
]
```
`narx` — so‘mda, faqat raqam. Narxi yo‘q mahsulotni savatga qo‘shib bo‘lmaydi.

## Aloqa
Telefon, Telegram havola va manzil `frontend/src/malumot.json` da. Bo‘sh qoldirilsa, saytda ko‘rinmaydi.
