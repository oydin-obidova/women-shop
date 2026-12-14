import { Search, X } from 'lucide-react'
import Kategoriyalar from './Kategoriyalar.jsx'
import Saralash from './Saralash.jsx'

export default function Filtr({
  qidiruv,
  setQidiruv,
  kategoriyalar,
  kategoriya,
  setKategoriya,
  saralash,
  setSaralash,
}) {
  return (
    <div
      className="mb-6 flex flex-col gap-4 rounded-[20px] border border-chiziq bg-oq p-4"
      role="search"
      aria-label="Katalog filtri"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex h-12 flex-1 items-center gap-2 rounded-full border border-chiziq bg-fon px-4 text-matn-och transition-colors focus-within:border-brend">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            className="min-w-0 flex-1 border-0 bg-transparent text-matn outline-none placeholder:text-matn-och/75 [&::-webkit-search-cancel-button]:hidden"
            value={qidiruv}
            onChange={(e) => setQidiruv(e.target.value)}
            placeholder="Mahsulot nomini yozing…"
            aria-label="Mahsulot qidirish"
          />
          {qidiruv !== '' && (
            <button
              type="button"
              className="-mr-2 grid size-11 place-items-center rounded-full bg-pushti-och text-brend-toq"
              onClick={() => setQidiruv('')}
              aria-label="Qidiruvni tozalash"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
        <Saralash qiymat={saralash} ozgartir={setSaralash} />
      </div>
      <Kategoriyalar royxat={kategoriyalar} tanlangan={kategoriya} tanlash={setKategoriya} />
    </div>
  )
}
