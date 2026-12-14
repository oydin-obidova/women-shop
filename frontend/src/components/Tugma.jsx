import { Link } from 'react-router'

const turlar = {
  asosiy: 'bg-brend text-oq hover:bg-brend-toq',
  ikkilamchi: 'border-2 border-brend bg-transparent text-brend hover:bg-pushti-och',
}

const olchamlar = {
  asosiy: 'min-h-12 px-6 py-3 text-base',
  kichik: 'min-h-11 px-4 py-2 text-sm',
}

/** Tugma class’larini boshqa element (masalan Link) uchun qaytaradi. */
export function tugmaUslubi(tur = 'asosiy', olcham = 'asosiy', qoshimcha = '') {
  const asos =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors disabled:cursor-not-allowed disabled:border-chiziq disabled:bg-chiziq disabled:text-matn-och'
  return `${asos} ${turlar[tur] || turlar.asosiy} ${olchamlar[olcham] || olchamlar.asosiy} ${qoshimcha}`.trim()
}

export default function Tugma({
  tur = 'asosiy',
  olcham = 'asosiy',
  to,
  keng = false,
  className = '',
  type = 'button',
  children,
  ...qolgan
}) {
  const sinf = tugmaUslubi(tur, olcham, `${keng ? 'w-full' : ''} ${className}`.trim())

  if (to) {
    return (
      <Link to={to} className={sinf} {...qolgan}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={sinf} {...qolgan}>
      {children}
    </button>
  )
}
