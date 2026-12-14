# RASMLAR.md — mahsulot rasmlarini almashtirish

Saytda **faqat haqiqiy mahsulot fotosuratlari** bo‘lishi kerak: o‘zingiz sotayotgan kiyim, sumka, poyabzal va aksessuarlarning o‘z rasmi. Internetdan olingan namuna rasm yoki chizma (illyustratsiya) mijozni ishonchsizlantiradi.

## Qanday ishlaydi

```
frontend/rasmlar-asl/   ← siz tashlaydigan original fotosuratlar (JPG/PNG)
        ↓  npm run rasmlar
frontend/public/rasmlar/ ← sayt ishlatadigan tayyor .webp fayllar (800px, sifat 80)
```

Skript rasmlarni avtomatik 800px kenglikka kichraytiradi, WebP formatiga o‘tkazadi va hajmini ~90% ga kamaytiradi. `public/rasmlar` ichidagi fayllarni qo‘lda tahrirlash shart emas — ular har safar qayta yaratiladi.

## Yangi rasm qo‘yish (5 qadam)

1. **Suratga oling.** Mahsulotni tekis, och fon oldida, yorug‘likda, to‘liq ko‘rinadigan qilib oling.
2. **Faylni nomlang** — lotin harflarida, bo‘sh joysiz: `qizil-atlas-koylak.jpg`, `charm-sumka-2.jpg`.
3. **Faylni `frontend/rasmlar-asl/` papkasiga tashlang.**
4. **Terminalda bajaring:**
   ```
   cd frontend
   npm run rasmlar
   ```
   Natijada `frontend/public/rasmlar/qizil-atlas-koylak.webp` paydo bo‘ladi.
5. **`frontend/src/mahsulotlar.json`** dagi kerakli mahsulotning `"rasm"` qiymatini yangilang:
   ```json
   "rasm": "qizil-atlas-koylak.webp"
   ```

So‘ng `npm run build` qilib, o‘zgarishlarni GitHub’ga push qiling.

## Mavjud rasmni almashtirish (eng oson yo‘l)

Fayl nomini **eskisi bilan bir xil** qoldiring:

1. eski faylni `frontend/rasmlar-asl/` dan o‘chiring (yoki ustiga yozing);
2. yangi fotosuratni xuddi shu nom bilan tashlang (masalan `atlas-koylak.jpg`);
3. `npm run rasmlar` ni ishga tushiring.

`mahsulotlar.json` ni o‘zgartirish kerak emas — sayt avtomatik yangi `.webp` ni ko‘rsatadi.

## Fotosuratga talablar

| Talab | Qiymat |
|---|---|
| Format | JPG yoki PNG (WebP’ni to‘g‘ridan-to‘g‘ri tashlamang) |
| Kenglik | kamida **800px**, afzali 1000–1600px |
| Nisbat | tik (4:5), masalan 1200×1500 — kartada shu nisbatda ko‘rinadi |
| Fon | tekis, och (oq yoki juda och pushti) |
| Yorug‘lik | tabiiy, soyasiz; flesh bilan emas |
| Hajmi | 5 MB gacha — skript o‘zi kichraytiradi |

Maslahat: bitta mahsulot uchun oldi va orqa ko‘rinish, mato yaqin plani yaxshi natija beradi. Har bir mahsulotga bitta asosiy rasm yetarli.

## Hozirgi holat

- **12 ta** mahsulotda haqiqiy fotosurat bor (`frontend/rasmlar-asl/*.jpg`).
- **9 ta** mahsulotda hozircha chizma (SVG) ishlatilgan: `bej-plash`, `qora-vodolazka`, `ipak-romol`, `yubka`, `jinsi-shim`, `paxta-mayka`, `yozgi-sandal`, `sariq-koylak`, `kardigan`.
- Ularni o‘z mahsulotingiz fotosurati bilan almashtiring: mos nom bilan `.jpg` fayl tashlang (masalan `yubka.jpg`), `npm run rasmlar` ni ishga tushiring. Bir xil nomda ham `.jpg`, ham `.svg` bo‘lsa, skript foto (.jpg/.png) ni ustun qo‘yadi.

## Tekshirish

```
cd frontend
Get-ChildItem public\rasmlar | Measure-Object -Property Length -Sum
```

Fayllar soni mahsulotlar soniga mos bo‘lishi va har bir `.webp` odatda 15–150 KB bo‘lishi kerak. Agar rasm juda katta bo‘lsa (300 KB dan yuqori), manba fayl juda katta yoki juda batafsil — 1200px gacha kichraytirib qayta urinib ko‘ring.

## Nima qilish mumkin emas

- `public/rasmlar/` ichida `.jpg` yoki `.svg` qoldirmang — sayt faqat `.webp` ishlatadi.
- Rasmni to‘g‘ridan-to‘g‘ri `public/rasmlar/` ga tashlamang — keyingi `npm run rasmlar` uni o‘chirmaydi, lekin hajmi optimallashtirilmaydi.
- Narx, o‘lcham yoki matoni faqat `mahsulotlar.json` orqali o‘zgartiring.
