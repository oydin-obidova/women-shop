import { useState } from 'react'
import { Link } from 'react-router'
import { ShoppingBag } from 'lucide-react'
import { narxFormat } from '../utils/narx.js'
import { rasmManzili } from '../utils/rasm.js'
import Reyting from './Reyting.jsx'

export default function MahsulotKartasi({ mahsulot, qoshish, savatdagiSoni = 0, reyting, bahoBer }) {
  const rasmSrc = rasmManzili(mahsulot.rasm)
  const manzil = `/mahsulot/${mahsulot.id}`
  const ranglar = mahsulot.ranglar || []
  const razmerlar = mahsulot.razmerlar || []

  const [rang, setRang] = useState(ranglar[0]?.nom || '')
  const [razmer, setRazmer] = useState(razmerlar[0] || '')

  return (
    <article className="karta">
      <Link className="karta-rasm" to={manzil} aria-label={mahsulot.nom}>
        {rasmSrc ? (
          <img src={rasmSrc} alt={mahsulot.nom} loading="lazy" />
        ) : (
          <span>Rasm yo‘q</span>
        )}
      </Link>

      <div className="karta-malumot">
        <Reyting
          jami={reyting?.jami || 0}
          soni={reyting?.soni || 0}
          mening={reyting?.mening || 0}
          onChange={bahoBer ? (q) => bahoBer(mahsulot.id, q) : undefined}
          hajm={13}
        />

        {mahsulot.kategoriya && <p className="karta-kategoriya">{mahsulot.kategoriya}</p>}
        <h3>
          <Link className="karta-nom-havola" to={manzil}>{mahsulot.nom}</Link>
        </h3>
        {mahsulot.tavsif && <p className="karta-tavsif">{mahsulot.tavsif}</p>}

        {ranglar.length > 0 && (
          <div className="ranglar" role="group" aria-label="Rangni tanlash">
            {ranglar.map((r) => (
              <button
                key={r.nom}
                type="button"
                className={`rang-dot ${rang === r.nom ? 'faol' : ''}`}
                style={{ background: r.kod }}
                onClick={() => setRang(r.nom)}
                aria-label={r.nom}
                aria-pressed={rang === r.nom}
                title={r.nom}
              />
            ))}
          </div>
        )}

        {razmerlar.length > 0 && (
          <div className="razmerlar" role="group" aria-label="Razmerni tanlash">
            {razmerlar.map((r) => (
              <button
                key={r}
                type="button"
                className={`razmer-tugma ${razmer === r ? 'faol' : ''}`}
                onClick={() => setRazmer(r)}
                aria-pressed={razmer === r}
              >
                {r}
              </button>
            ))}
          </div>
        )}

        <div className="karta-past">
          <strong className="karta-narx">
            {mahsulot.narx ? narxFormat(mahsulot.narx) : 'Narx kiritilmagan'}
          </strong>
          <button
            type="button"
            className="karta-savat-tugma"
            onClick={() => qoshish(mahsulot.id, rang, razmer)}
            disabled={!mahsulot.narx}
            aria-label={`${mahsulot.nom} savatga qo‘shish`}
          >
            <ShoppingBag size={17} aria-hidden="true" />
            <span>Savatga qo‘shish</span>
            {savatdagiSoni > 0 && <b>{savatdagiSoni}</b>}
          </button>
        </div>
      </div>
    </article>
  )
}
