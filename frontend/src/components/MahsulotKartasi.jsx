import { useState } from 'react'
import { Link } from 'react-router'
import { Heart, ShoppingBag } from 'lucide-react'
import { narxFormat } from '../utils/narx.js'
import { rasmManzili } from '../utils/rasm.js'
import Reyting from './Reyting.jsx'
import Tugma from './Tugma.jsx'

export default function MahsulotKartasi({
  mahsulot,
  qoshish,
  savatdagiSoni = 0,
  reyting,
  sevimli = false,
  sevimliAlmashtir,
  darhol = false,
}) {
  const rasmSrc = rasmManzili(mahsulot.rasm)
  const manzil = `/mahsulot/${mahsulot.id}`
  const ranglar = mahsulot.ranglar || []
  const razmerlar = mahsulot.razmerlar || []

  const [rang, setRang] = useState(ranglar[0]?.nom || '')
  const [razmer, setRazmer] = useState(razmerlar[0] || '')

  return (
    <article className="group flex flex-col overflow-hidden rounded-[18px] border border-chiziq bg-oq transition-colors hover:border-pushti">
      <div className="relative aspect-[4/5] overflow-hidden bg-pushti-och">
        <Link
          className="grid h-full w-full place-items-center text-[13px] text-matn-och"
          to={manzil}
          aria-label={mahsulot.nom}
        >
          {rasmSrc ? (
            <img
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
              src={rasmSrc}
              alt={mahsulot.nom}
              width={800}
              height={1000}
              loading={darhol ? 'eager' : 'lazy'}
              decoding="async"
            />
          ) : (
            <span>Rasm yo‘q</span>
          )}
        </Link>

        {sevimliAlmashtir && (
          <button
            type="button"
            className={`absolute top-2 right-2 grid size-11 place-items-center rounded-full border border-chiziq bg-oq/90 backdrop-blur-sm transition-colors ${
              sevimli ? 'text-brend' : 'text-matn-och hover:text-brend'
            }`}
            onClick={() => sevimliAlmashtir(mahsulot.id)}
            aria-label={sevimli ? `${mahsulot.nom} sevimlilardan olib tashlash` : `${mahsulot.nom} sevimlilarga qo‘shish`}
            aria-pressed={sevimli}
          >
            <Heart size={20} fill={sevimli ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <Reyting jami={reyting?.jami || 0} soni={reyting?.soni || 0} mening={reyting?.mening || 0} hajm={13} />

        {mahsulot.kategoriya && <p className="mb-1 text-xs text-matn-och">{mahsulot.kategoriya}</p>}
        <h3 className="mb-1 font-sarlavha text-[17px] leading-[1.3]">
          <Link className="hover:text-brend" to={manzil}>
            {mahsulot.nom}
          </Link>
        </h3>
        {mahsulot.tavsif && <p className="mb-2 text-[13px] leading-normal text-matn-och">{mahsulot.tavsif}</p>}

        {ranglar.length > 0 && (
          <div className="mb-1 flex flex-wrap items-center gap-1" role="group" aria-label="Rangni tanlash">
            {ranglar.map((r) => (
              <button
                key={r.nom}
                type="button"
                className="grid size-11 place-items-center rounded-full"
                onClick={() => setRang(r.nom)}
                aria-label={r.nom}
                aria-pressed={rang === r.nom}
                title={r.nom}
              >
                <span
                  className={`size-6 rounded-full border-2 border-oq ${
                    rang === r.nom
                      ? 'ring-2 ring-brend ring-offset-2 ring-offset-oq'
                      : 'shadow-[0_0_0_1px_var(--color-chiziq)]'
                  }`}
                  style={{ background: r.kod }}
                />
              </button>
            ))}
          </div>
        )}

        {razmerlar.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1" role="group" aria-label="Razmerni tanlash">
            {razmerlar.map((r) => (
              <button
                key={r}
                type="button"
                className={`min-h-11 min-w-11 rounded-lg border bg-oq px-2 text-xs font-medium transition-colors ${
                  razmer === r
                    ? 'border-brend bg-pushti-och text-brend-toq'
                    : 'border-chiziq text-matn-och'
                }`}
                onClick={() => setRazmer(r)}
                aria-pressed={razmer === r}
              >
                {r}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <strong className="text-base font-bold text-brend">
            {mahsulot.narx ? narxFormat(mahsulot.narx) : 'Narx kiritilmagan'}
          </strong>
          <Tugma
            olcham="kichik"
            keng
            onClick={() => qoshish(mahsulot.id, rang, razmer)}
            disabled={!mahsulot.narx}
            aria-label={`${mahsulot.nom} savatga qo‘shish`}
          >
            <ShoppingBag size={17} aria-hidden="true" />
            <span>Savatga qo‘shish</span>
            {savatdagiSoni > 0 && (
              <b className="grid h-5 min-w-5 place-items-center rounded-full bg-pushti px-1 text-xs text-brend-toq">
                {savatdagiSoni}
              </b>
            )}
          </Tugma>
        </div>
      </div>
    </article>
  )
}
