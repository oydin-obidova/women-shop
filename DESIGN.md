# DESIGN.md — Women's shop dizayn qoidalari

Bu fayl saytning yagona dizayn manbasi. Har qanday yangi komponent va sahifa shu qoidalarga mos bo‘lishi shart.

## 1. Ranglar

Ranglar `frontend/src/index.css` dagi `@theme` blokida token sifatida berilgan. Tailwind’da `bg-brend`, `text-xato`, `border-chiziq` kabi class’lar shu tokenlardan hosil bo‘ladi. Komponentlarda hex kodni to‘g‘ridan-to‘g‘ri yozish taqiqlanadi.

| Token | Class misoli | HEX | Vazifasi |
|---|---|---|---|
| `--color-brend` | `bg-brend`, `text-brend` | `#B3123F` | Asosiy brend rangi, asosiy tugma, narx, faol holat |
| `--color-brend-toq` | `bg-brend-toq`, `text-brend-toq` | `#8C0D31` | Brendning to‘q soyasi, sarlavhalar, hover |
| `--color-pushti` | `bg-pushti`, `border-pushti` | `#F4A4BB` | Ikkinchi darajali urg‘u, hero gradienti, badge |
| `--color-pushti-och` | `bg-pushti-och` | `#FDE4EB` | Yumshoq fon, rasm o‘rni, tanlangan holat |
| `--color-fon` | `bg-fon` | `#FFF5F8` | Sahifa foni, input foni |
| `--color-oq` | `bg-oq`, `text-oq` | `#FFFFFF` | Karta va panel foni, brend ustidagi matn |
| `--color-matn` | `text-matn` | `#3A1220` | Asosiy matn |
| `--color-matn-och` | `text-matn-och` | `#85586A` | Ikkinchi darajali matn, izohlar |
| `--color-chiziq` | `border-chiziq` | `#F3CFDA` | Chegara (border), ajratgich |
| `--color-yulduz` | `text-yulduz` | `#E0A400` | To‘ldirilgan yulduz |
| `--color-yulduz-och` | `text-yulduz-och` | `#E6D2D9` | Bo‘sh yulduz |
| `--color-xato` | `text-xato`, `border-xato` | `#C8102E` | Xato matni va xato input chegarasi |

Qo‘shimcha: `#e6d2d9` faqat `--color-yulduz-och` sifatida ishlatiladi.

## 2. Shrift

| Rol | Shrift | Og‘irlik | Tailwind |
|---|---|---|---|
| Sarlavhalar, logotip, narx (katta) | Playfair Display, Georgia, serif | 600–700 | `font-sarlavha` |
| Asosiy matn, tugmalar, forma | Jost, system-ui, sans-serif | 400–600 | `font-asosiy` |

Google Fonts `index.css` boshida ulanadi.

## 3. Matn o‘lchamlari

| Element | O‘lcham / qator balandligi | Tailwind |
|---|---|---|
| Hero sarlavhasi (h1) | `clamp(34px, 5vw, 56px)` / 1.1 | `text-[clamp(34px,5vw,56px)] leading-[1.1]` |
| Sahifa sarlavhasi (h2) | 34px / 1.2 | `text-[34px] leading-[1.2]` |
| Karta sarlavhasi (h3) | 17px / 1.3 | `text-[17px] leading-[1.3]` |
| Mahsulot sahifasi h1 | `clamp(26px, 4vw, 38px)` / 1.15 | `text-[clamp(26px,4vw,38px)] leading-[1.15]` |
| Katta narx | 24px / 1.2 | `text-2xl` |
| Asosiy matn | 16px / 1.6 | `text-base leading-relaxed` |
| Kichik matn | 14px / 1.5 | `text-sm` |
| Izoh, tavsif (kartada) | 13px / 1.5 | `text-[13px]` |
| Yorliq, badge | 12px / 1.4 | `text-xs` |

## 4. Oraliqlar (spacing)

Faqat **4 ga karrali** qiymatlar ishlatiladi. Tailwind shkalasi: `1 = 4px`, `2 = 8px`, `3 = 12px`, `4 = 16px`, `5 = 20px`, `6 = 24px`, `8 = 32px`, `10 = 40px`, `12 = 48px`, `14 = 56px`, `16 = 64px`, `18 = 72px`.

Ruxsat etilgan qadamlar: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 72 px.
`0.5`, `1.5`, `2.5`, `3.5` kabi qiymatlar (2, 6, 10, 14 px) ishlatilmaydi.

Asosiy qoidalar:
- bo‘limlar orasida `gap-4`–`gap-8`, sahifa bo‘limlari orasida `mt-8`–`mt-12`;
- karta ichida `p-4`;
- sahifa chetlari: mobil `px-4`, `sm` dan boshlab `px-6`;
- kontent maksimal kengligi `1180px`.

## 5. Burchaklar

| Element | Radius | Tailwind |
|---|---|---|
| Tugma, badge, chip, qidiruv | to‘liq yumaloq | `rounded-full` |
| Razmer tugmasi, input | 8–12px | `rounded-lg`, `rounded-xl` |
| Karta | 18px | `rounded-[18px]` |
| Panel, filtr, xulosa | 20px | `rounded-[20px]` |
| Mahsulot tafsiloti | 24px | `rounded-[24px]` |
| Hero | 28px | `rounded-[28px]` |

## 6. Tugmalar

Asosiy tugma — alohida `Tugma` komponenti (`frontend/src/components/Tugma.jsx`). Qo‘lda `bg-brend ...` yozilmaydi.

### Asosiy tugma (`tur="asosiy"`)
- fon `bg-brend`, matn `text-oq`;
- balandligi kamida **48px** (`min-h-12`), gorizontal padding `px-6`;
- `rounded-full`, `font-semibold`, matn 16px (`text-base`);
- hover: `bg-brend-toq`;
- o‘chiq: `bg-chiziq text-matn-och`, `cursor-not-allowed`;
- to‘liq kenglik kerak bo‘lsa `keng` prop.

### Ikkinchi tugma (`tur="ikkilamchi"`)
- shaffof fon, `border-2 border-brend`, matn `text-brend`;
- hover: `bg-pushti-och`;
- balandligi va radiusi asosiy tugma bilan bir xil.

### Matnli havola
- `text-brend font-semibold`, hoverda `underline`.

## 7. Kartochka

- fon `bg-oq`, chegara `border border-chiziq`, radius `18px`, `overflow-hidden`;
- rasm nisbati **4:5** (`aspect-[4/5]`), `object-cover`, fon `bg-pushti-och`;
- rasm ustida o‘ng yuqorida **sevimlilar** tugmasi: 44×44px, oq fon, yurak belgisi; tanlanganda `text-brend` va to‘ldirilgan yurak;
- hover: chegara `border-pushti`, rasm sekin `scale-[1.03]` (200ms);
- ichki padding `p-4`;
- tartib: yulduzlar → kategoriya (12px) → nom (17px, `font-sarlavha`) → tavsif (13px) → ranglar → razmerlar → narx + savat tugmasi;
- narx `text-brend font-bold text-base`;
- savat tugmasi karta enida to‘liq (`w-full`), balandligi kamida 44px.

## 8. Telefon qoidalari

Dizayn **avval 390px** uchun quriladi, keyin kattalashtiriladi (mobile-first).

| Kenglik | Katalog ustunlari |
|---|---|
| `< 640px` (390px asosiy) | **1 ustun** |
| `≥ 640px` (`sm`) | **2 ustun** |
| `≥ 1024px` (`lg`) | **4 ustun** |

- Header mobil holatda ikki qatorga yig‘iladi: 1-qatorda logotip, sevimlilar va savat; 2-qatorda to‘liq kenglikdagi qidiruv. Menyu havolalari (`Bosh sahifa`, `Katalog`) 768px dan boshlab ko‘rinadi.
- **Bosiladigan har bir narsa kamida 44×44px** bo‘lishi shart: tugmalar, havolalar, yulduzlar (mahsulot sahifasida), rang nuqtalari, razmer tugmalari, savatdagi +/− va o‘chirish.
- Kartadagi yulduzlar faqat ko‘rsatish uchun (bosilmaydi); baho mahsulot sahifasida beriladi, u yerda har bir yulduz 44×44px.
- Mahsulot tafsiloti, savat va buyurtma sahifalari 1024px gacha bir ustunga tushadi.
- Gorizontal surilish (scroll) bo‘lmasligi kerak; minimal kenglik 320px.

## 9. Fokus va harakat

- `:focus-visible`: 3px `--color-brend` kontur, `outline-offset: 2px`;
- o‘tishlar 200ms (`transition-colors`);
- `prefers-reduced-motion: reduce` da barcha animatsiya va smooth scroll o‘chiriladi.

## 10. Holatlar

- **Bo‘sh holat**: oq fon, 2px punktir `border-pushti`, markazlashgan matn, asosiy tugma.
- **Xato**: input chegarasi `border-xato`, xato matni `text-xato text-[13px] font-medium`.
- **O‘chiq**: `bg-chiziq text-matn-och cursor-not-allowed`.
- **Tanlangan**: `bg-pushti-och text-brend-toq border-brend` yoki `bg-brend text-oq`.

## 11. Bildirishnoma (toast)

Savatga yoki sevimlilarga qo‘shilganda pastda qisqa xabar chiqadi (`Xabar` komponenti).

- oq karta, `border border-chiziq`, `rounded-full`, soya `0 12px 32px rgba(58,18,32,0.18)`;
- chapda 32px yashil-pushti doira ichida `Check` belgisi (`bg-pushti-och text-brend-toq`);
- matn 14px, yonida `Savat` havolasi va 44×44 yopish tugmasi;
- joylashuvi: mobilda pastdan 20px, chetlari 16px; `sm` dan o‘ng past burchakda;
- 2.8 soniyadan keyin o‘zi yo‘qoladi; `role="status"`, `aria-live="polite"`.

## 12. Saralash va sevimlilar

- **Saralash** — `Filtr` ichida, qidiruv bilan bir qatorda: `Saralash` komponenti, `ArrowDownUp` belgisi, balandligi 44px, `rounded-full`, oq fon. Variantlar: `Standart`, `Narx: arzon → qimmat`, `Narx: qimmat → arzon`, `Nom: A–Z`.
- **Sevimlilar** — yurak belgisi bilan saqlanadi: kartada rasm ustida, mahsulot sahifasida `Sevimlilarga` / `Sevimlilarda` ikkinchi tugmasi. Header’da yurak havolasi va soni badge’da. Bo‘sh holatda `/sevimlilar` sahifasida yurak ikonkasi, izoh va `Katalogga o‘tish` tugmasi.
