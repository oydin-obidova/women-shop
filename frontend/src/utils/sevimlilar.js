import { useEffect, useState } from 'react'

const KALIT = 'womens-shop-sevimlilar'

function sevimlilarniOqish() {
  try {
    const v = JSON.parse(localStorage.getItem(KALIT))
    if (!Array.isArray(v)) return []
    return [...new Set(v.map(Number).filter((id) => Number.isFinite(id)))]
  } catch {
    return []
  }
}

/**
 * Sevimlilar ro‘yxati (id’lar). Brauzer xotirasida `womens-shop-sevimlilar` kaliti bilan saqlanadi.
 */
export function useSevimlilar() {
  const [sevimlilar, setSevimlilar] = useState(sevimlilarniOqish)

  useEffect(() => {
    try {
      localStorage.setItem(KALIT, JSON.stringify(sevimlilar))
    } catch {
      /* xotira ruxsat bermadi */
    }
  }, [sevimlilar])

  function almashtir(id) {
    setSevimlilar((eski) =>
      eski.includes(id) ? eski.filter((x) => x !== id) : [...eski, id],
    )
  }

  return { sevimlilar, almashtir }
}
