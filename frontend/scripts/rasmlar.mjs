import { mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

/**
 * Rasmlarni tayyorlash skripti.
 *
 * Manba: frontend/rasmlar-asl/  (o‘zgartirilmaydi)
 * Natija: frontend/public/rasmlar/*.webp (saytda ishlatiladi)
 *
 * Qoidalar: kenglik 800px, WebP, sifat 80, kichik rasmlar kattalashtirilmaydi.
 * Bir xil nomda ham .jpg, ham .svg bo‘lsa — foto (.jpg/.png) ustuvor.
 *
 * Ishga tushirish: npm run rasmlar
 */

const ildiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const manba = path.join(ildiz, 'rasmlar-asl')
const natija = path.join(ildiz, 'public', 'rasmlar')

const KENG = 800
const SIFAT = 80
const RASTER = /\.(jpe?g|png)$/i
const VEKTOR = /\.svg$/i

function kb(bayt) {
  return bayt >= 1024 * 1024
    ? `${(bayt / (1024 * 1024)).toFixed(2)} MB`
    : `${Math.max(1, Math.round(bayt / 1024))} KB`
}

async function fayllar() {
  try {
    return (await readdir(manba, { withFileTypes: true }))
      .filter((f) => f.isFile() && (RASTER.test(f.name) || VEKTOR.test(f.name)))
      .map((f) => f.name)
      .sort()
  } catch {
    console.error(`Manba papka topilmadi: ${manba}`)
    process.exit(1)
  }
}

async function main() {
  await mkdir(natija, { recursive: true })
  await mkdir(manba, { recursive: true })

  const hammasi = await fayllar()
  const fotoNomlar = new Set(
    hammasi.filter((n) => RASTER.test(n)).map((n) => path.parse(n).name.toLowerCase()),
  )

  let jamiKirish = 0
  let jamiChiqish = 0
  let soni = 0

  for (const nom of hammasi) {
    const asos = path.parse(nom).name
    if (VEKTOR.test(nom) && fotoNomlar.has(asos.toLowerCase())) {
      console.log(`↷ ${nom} — xuddi shu nomdagi foto ustun, o‘tkazib yuborildi`)
      continue
    }

    const kirish = path.join(manba, nom)
    const chiqish = path.join(natija, `${asos}.webp`)

    try {
      const { size } = await stat(kirish)
      const info = await sharp(kirish, { density: 200 })
        .resize({ width: KENG, withoutEnlargement: true })
        .webp({ quality: SIFAT })
        .toFile(chiqish)
      const chiqishHajmi = (await stat(chiqish)).size
      jamiKirish += size
      jamiChiqish += chiqishHajmi
      soni += 1
      const foiz = Math.round((1 - chiqishHajmi / size) * 100)
      console.log(
        `✓ ${nom} → ${asos}.webp  ${kb(size)} → ${kb(chiqishHajmi)} (−${foiz}%)  ${info.width}×${info.height}`,
      )
    } catch (xato) {
      console.error(`✗ ${nom}: ${xato.message}`)
      process.exitCode = 1
    }
  }

  const boshqa = (await readdir(natija)).filter((n) => /\.(jpe?g|png|svg)$/i.test(n))
  if (boshqa.length > 0) {
    console.log(`\nDiqqat: public/rasmlar ichida eski formatdagi fayllar bor: ${boshqa.join(', ')}`)
    console.log('Saytga faqat .webp kerak — ularni o‘chirish mumkin.')
  }

  console.log(`\nTayyor: ${soni} ta rasm`)
  console.log(`Manba hajmi:  ${kb(jamiKirish)}`)
  console.log(`WebP hajmi:   ${kb(jamiChiqish)}`)
  if (jamiKirish > 0) {
    console.log(`Tejaldi:      ${kb(jamiKirish - jamiChiqish)} (−${Math.round((1 - jamiChiqish / jamiKirish) * 100)}%)`)
  }
}

main().catch((xato) => {
  console.error(xato)
  process.exit(1)
})
