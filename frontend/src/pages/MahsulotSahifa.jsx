import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, Heart, ShoppingBag } from 'lucide-react'
import MahsulotlarRoyxati from '../components/MahsulotlarRoyxati.jsx'
import Reyting from '../components/Reyting.jsx'
import Tugma from '../components/Tugma.jsx'
import { narxFormat } from '../utils/narx.js'
import { rasmManzili } from '../utils/rasm.js'

export default function MahsulotSahifa({
  mahsulotlar,
  qoshish,
  savat,
  reytinglar = {},
  bahoBer,
  sevimlilar = [],
  sevimliAlmashtir,
}) {
  const { id } = useParams()
  const mahsulot = mahsulotlar.find((m) => String(m.id) === id)

  const [rang, setRang] = useState(mahsulot?.ranglar?.[0]?.nom || '')
  const [razmer, setRazmer] = useState(mahsulot?.razmerlar?.[0] || '')

  useEffect(() => {
    setRang(mahsulot?.ranglar?.[0]?.nom || '')
    setRazmer(mahsulot?.razmerlar?.[0] || '')
  }, [mahsulot?.id])

  if (!mahsulot) {
    return (
      <section className="pt-3 pb-18">
        <div className="rounded-[20px] border-2 border-dashed border-pushti bg-oq px-6 py-14 text-center">
          <h3 className="mb-2 font-sarlavha text-[22px] text-brend-toq">Mahsulot topilmadi</h3>
          <p className="text-matn-och">So‘ralgan mahsulot katalogda mavjud emas.</p>
          <div className="mt-5">
            <Tugma to="/katalog">Katalogga qaytish</Tugma>
          </div>
        </div>
      </section>
    )
  }

  const rasmSrc = rasmManzili(mahsulot.rasm)
  const ranglar = mahsulot.ranglar || []
  const razmerlar = mahsulot.razmerlar || []
  const reyting = reytinglar[mahsulot.id]
  const sevimli = sevimlilar.includes(mahsulot.id)
  const savatdagiSoni = savat
    .filter((q) => q.id === mahsulot.id)
    .reduce((s, q) => s + q.soni, 0)
  const oxshash = mahsulotlar
    .filter((m) => m.id !== mahsulot.id && m.kategoriya === mahsulot.kategoriya)
    .slice(0, 3)

  return (
    <section className="pt-3 pb-18">
      <Link className="mb-5 inline-flex min-h-11 items-center gap-1 font-semibold text-brend hover:underline" to="/katalog">
        <ArrowLeft size={17} aria-hidden="true" />
        <span>Katalogga qaytish</span>
      </Link>

      <div className="grid gap-6 rounded-[24px] border border-chiziq bg-oq p-4 sm:p-6 lg:grid-cols-[minmax(280px,460px)_1fr] lg:items-start lg:gap-9">
        <div className="grid aspect-[4/5] place-items-center overflow-hidden rounded-[18px] bg-pushti-och text-matn-och">
          {rasmSrc ? (
            <img
              className="h-full w-full object-cover"
              src={rasmSrc}
              alt={mahsulot.nom}
              width={800}
              height={1000}
              loading="eager"
              decoding="async"
            />
          ) : (
            <span>Rasm yo‘q</span>
          )}
        </div>

        <div className="min-w-0">
          {mahsulot.kategoriya && <p className="mb-1 text-xs text-matn-och">{mahsulot.kategoriya}</p>}
          <h1 className="mt-1 mb-3 font-sarlavha text-[clamp(26px,4vw,38px)] leading-[1.15] text-brend-toq">
            {mahsulot.nom}
          </h1>
          <strong className="mb-4 block text-2xl font-bold text-brend">
            {mahsulot.narx ? narxFormat(mahsulot.narx) : 'Narx kiritilmagan'}
          </strong>

          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Reyting
              jami={reyting?.jami || 0}
              soni={reyting?.soni || 0}
              mening={reyting?.mening || 0}
              onChange={bahoBer ? (q) => bahoBer(mahsulot.id, q) : undefined}
              hajm={20}
              className="mb-0"
            />
            <span className="text-[13px] text-matn-och">
              {reyting?.mening
                ? `Siz ${reyting.mening} yulduz berdingiz`
                : 'Yulduzni bosib mahsulotni baholang'}
            </span>
          </div>

          {mahsulot.tavsif && <p className="mb-7 text-base leading-[1.7] text-matn-och">{mahsulot.tavsif}</p>}

          {ranglar.length > 0 && (
            <div className="mb-4 flex flex-col gap-2">
              <span className="text-sm text-matn-och">
                Rang: <b className="text-matn">{rang}</b>
              </span>
              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Rangni tanlash">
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
                      className={`size-7 rounded-full border-2 border-oq ${
                        rang === r.nom
                          ? 'ring-2 ring-brend ring-offset-2 ring-offset-oq'
                          : 'shadow-[0_0_0_1px_var(--color-chiziq)]'
                      }`}
                      style={{ background: r.kod }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {razmerlar.length > 0 && (
            <div className="mb-4 flex flex-col gap-2">
              <span className="text-sm text-matn-och">
                Razmer: <b className="text-matn">{razmer}</b>
              </span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Razmerni tanlash">
                {razmerlar.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`min-h-11 min-w-11 rounded-xl border bg-oq px-3 text-sm font-medium transition-colors ${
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
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Tugma onClick={() => qoshish(mahsulot.id, rang, razmer)} disabled={!mahsulot.narx}>
              <ShoppingBag size={18} aria-hidden="true" />
              <span>Savatga qo‘shish</span>
              {savatdagiSoni > 0 && (
                <b className="grid h-5 min-w-5 place-items-center rounded-full bg-pushti px-1 text-xs text-brend-toq">
                  {savatdagiSoni}
                </b>
              )}
            </Tugma>

            {sevimliAlmashtir && (
              <Tugma
                tur="ikkilamchi"
                onClick={() => sevimliAlmashtir(mahsulot.id)}
                aria-pressed={sevimli}
              >
                <Heart size={18} fill={sevimli ? 'currentColor' : 'none'} aria-hidden="true" />
                <span>{sevimli ? 'Sevimlilarda' : 'Sevimlilarga'}</span>
              </Tugma>
            )}

            {savatdagiSoni > 0 && (
              <Tugma tur="ikkilamchi" to="/savat">
                Savatga o‘tish
              </Tugma>
            )}
          </div>
        </div>
      </div>

      {oxshash.length > 0 && (
        <div className="mt-12">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-sarlavha text-[34px] text-brend-toq">O‘xshash mahsulotlar</h2>
            <Link className="text-sm font-semibold text-brend hover:underline sm:text-[15px]" to="/katalog">
              Barchasi →
            </Link>
          </div>
          <MahsulotlarRoyxati
            mahsulotlar={oxshash}
            bosh={false}
            qidiruvBor={false}
            qoshish={qoshish}
            savat={savat}
            reytinglar={reytinglar}
            sevimlilar={sevimlilar}
            sevimliAlmashtir={sevimliAlmashtir}
          />
        </div>
      )}
    </section>
  )
}
