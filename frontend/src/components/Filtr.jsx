import { Search, X } from 'lucide-react'
import Kategoriyalar from './Kategoriyalar.jsx'

export default function Filtr({ qidiruv, setQidiruv, kategoriyalar, kategoriya, setKategoriya }) {
  return (
    <div className="filtr" role="search" aria-label="Katalog filtri">
      <div className="filtr-qidiruv">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          value={qidiruv}
          onChange={(e) => setQidiruv(e.target.value)}
          placeholder="Mahsulot nomini yozing…"
          aria-label="Mahsulot qidirish"
        />
        {qidiruv !== '' && (
          <button
            type="button"
            className="filtr-tozalash"
            onClick={() => setQidiruv('')}
            aria-label="Qidiruvni tozalash"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>
      <Kategoriyalar royxat={kategoriyalar} tanlangan={kategoriya} tanlash={setKategoriya} />
    </div>
  )
}
