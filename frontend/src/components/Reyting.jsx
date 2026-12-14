import { Star } from 'lucide-react'

export default function Reyting({ jami = 0, soni = 0, mening = 0, onChange, hajm = 14, className = '' }) {
  const ortacha = soni > 0 ? jami / soni : 0
  const yulduzlar = [1, 2, 3, 4, 5]

  return (
    <div className={`mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`.trim()}>
      <div
        className="flex items-center gap-1"
        role={onChange ? 'group' : undefined}
        aria-label={onChange ? 'Mahsulotni baholash' : 'Reyting'}
      >
        {yulduzlar.map((y) => {
          const toldi = y <= Math.round(ortacha)

          if (!onChange) {
            return (
              <Star
                key={y}
                size={hajm}
                className={toldi ? 'text-yulduz' : 'text-yulduz-och'}
                aria-hidden="true"
              />
            )
          }

          return (
            <button
              key={y}
              type="button"
              className={`inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-pushti-och ${
                mening >= y ? 'text-yulduz' : 'text-yulduz-och'
              }`}
              onClick={() => onChange(y)}
              aria-label={`${y} yulduz berish`}
              aria-pressed={mening === y}
              title={`${y} yulduz`}
            >
              <Star size={hajm} aria-hidden="true" />
            </button>
          )
        })}
      </div>
      <span className="text-xs text-matn-och">
        {soni > 0 ? `${ortacha.toFixed(1)} · ${soni} ta baho` : 'Baho berilmagan'}
      </span>
    </div>
  )
}
