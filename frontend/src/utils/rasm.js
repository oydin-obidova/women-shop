/**
 * Mahsulot rasmi uchun to‘liq manzil qaytaradi.
 * Mahalliy fayl nomi ("koylak.webp") ham, to‘liq havola ("https://...") ham ishlaydi.
 * GitHub Pages kabi ichki papkada joylashganda ham to‘g‘ri yo‘l beradi.
 */
export function rasmManzili(rasm, baza = `${import.meta.env.BASE_URL}rasmlar/`) {
  if (!rasm) return ''
  if (/^(https?:\/\/|data:)/i.test(rasm)) return rasm
  if (rasm.startsWith('/')) {
    const ildiz = import.meta.env.BASE_URL.replace(/\/$/, '')
    return `${ildiz}${rasm}`
  }
  return `${baza}${rasm}`
}
