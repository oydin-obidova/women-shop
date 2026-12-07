/**
 * Mahsulot rasmi uchun to‘liq manzil qaytaradi.
 * Mahalliy fayl nomi ("koylak.jpg") ham, to‘liq havola ("https://...") ham ishlaydi.
 */
export function rasmManzili(rasm, baza = '/rasmlar/') {
  if (!rasm) return ''
  if (/^(https?:\/\/|data:|\/)/i.test(rasm)) return rasm
  return `${baza}${rasm}`
}
