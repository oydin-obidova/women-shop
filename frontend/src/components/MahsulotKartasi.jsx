import { ShoppingBag } from 'lucide-react'
import { narxFormat } from '../utils/narx.js'

export default function MahsulotKartasi({ mahsulot, qoshish }) {
  return (
    <article className="karta">
      <div className="karta-rasm">
        {mahsulot.rasm ? (
          <img src={`/rasmlar/${mahsulot.rasm}`} alt={mahsulot.nom} loading="lazy" />
        ) : (
          <span>Rasm yo‘q</span>
        )}
      </div>
      <div className="karta-malumot">
        {mahsulot.kategoriya && <p className="karta-kategoriya">{mahsulot.kategoriya}</p>}
        <h3>{mahsulot.nom}</h3>
        {mahsulot.tavsif && <p className="karta-tavsif">{mahsulot.tavsif}</p>}
        <div className="karta-past">
          <strong>{mahsulot.narx ? narxFormat(mahsulot.narx) : 'Narx kiritilmagan'}</strong>
          <button
            onClick={() => qoshish(mahsulot.id)}
            disabled={!mahsulot.narx}
            aria-label={`${mahsulot.nom} savatga qo‘shish`}
            title="Savatga qo‘shish"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </article>
  )
}
