import { ShoppingBag } from 'lucide-react'
import { narxFormat } from '../utils/narx.js'
import { rasmManzili } from '../utils/rasm.js'

export default function MahsulotKartasi({ mahsulot, qoshish, savatdagiSoni = 0 }) {
  const rasmSrc = rasmManzili(mahsulot.rasm)

  return (
    <article className="karta">
      <div className="karta-rasm">
        {rasmSrc ? (
          <img src={rasmSrc} alt={mahsulot.nom} loading="lazy" />
        ) : (
          <span>Rasm yo‘q</span>
        )}
      </div>
      <div className="karta-malumot">
        {mahsulot.kategoriya && <p className="karta-kategoriya">{mahsulot.kategoriya}</p>}
        <h3>{mahsulot.nom}</h3>
        {mahsulot.tavsif && <p className="karta-tavsif">{mahsulot.tavsif}</p>}
        <div className="karta-past">
          <strong className="karta-narx">
            {mahsulot.narx ? narxFormat(mahsulot.narx) : 'Narx kiritilmagan'}
          </strong>
          <button
            type="button"
            className="karta-savat-tugma"
            onClick={() => qoshish(mahsulot.id)}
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
