// 3900000 -> "3 900 000 so‘m"
export function narxFormat(narx) {
  const raqam = Math.round(Number(narx) || 0)
  return `${String(raqam).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`
}
