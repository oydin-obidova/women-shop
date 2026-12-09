import { Star } from 'lucide-react'

export default function Reyting({ jami = 0, soni = 0, mening = 0, onChange, hajm = 14 }) {
  const ortacha = soni > 0 ? jami / soni : 0
  const yulduzlar = [1, 2, 3, 4, 5]

  return (
    <div className="reyting">
      <div
        className="reyting-yulduzlar"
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
                className={toldi ? 'toldi' : ''}
                aria-hidden="true"
              />
            )
          }

          return (
            <button
              key={y}
              type="button"
              className={`reyting-yulduz ${mening >= y ? 'toldi' : ''}`}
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
      <span className="reyting-matn">
        {soni > 0 ? `${ortacha.toFixed(1)} · ${soni} ta baho` : 'Baho berilmagan'}
      </span>
    </div>
  )
}
