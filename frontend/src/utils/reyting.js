import { useEffect, useState } from 'react'

const KALIT = 'womens-shop-reytinglar'

function reytinglarniOqish() {
  try {
    const v = JSON.parse(localStorage.getItem(KALIT))
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {}
  } catch {
    return {}
  }
}

/**
 * Mahsulot baholari. Har bir mahsulot uchun { jami, soni, mening } saqlanadi:
 * jami — barcha yulduzlar yig‘indisi, soni — baholar soni, mening — foydalanuvchi bahosi.
 */
export function useReytinglar() {
  const [reytinglar, setReytinglar] = useState(reytinglarniOqish)

  useEffect(() => {
    try {
      localStorage.setItem(KALIT, JSON.stringify(reytinglar))
    } catch {
      /* xotira ruxsat bermadi */
    }
  }, [reytinglar])

  function bahoBer(id, qiymat) {
    const yulduz = Math.min(5, Math.max(1, Math.round(Number(qiymat) || 0)))
    setReytinglar((eski) => {
      const bor = eski[id] || { jami: 0, soni: 0, mening: 0 }
      return {
        ...eski,
        [id]: {
          jami: bor.jami - (bor.mening || 0) + yulduz,
          soni: bor.mening ? bor.soni : bor.soni + 1,
          mening: yulduz,
        },
      }
    })
  }

  return { reytinglar, bahoBer }
}
