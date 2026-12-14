import { Link } from 'react-router'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { narxFormat } from '../utils/narx.js'
import { rasmManzili } from '../utils/rasm.js'
import Tugma from '../components/Tugma.jsx'

export default function SavatSahifa({ qatorlar, jami, ozgartir, ochirish }) {
  return (
    <section className="pt-3 pb-18">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="font-sarlavha text-[34px] text-brend-toq">Savat</h2>
        <span className="text-sm text-matn-och">
          {qatorlar.reduce((s, q) => s + q.soni, 0)} ta mahsulot
        </span>
      </div>

      {qatorlar.length === 0 ? (
        <div className="rounded-[20px] border-2 border-dashed border-pushti bg-oq px-6 py-14 text-center">
          <h3 className="mb-2 font-sarlavha text-[22px] text-brend-toq">Savat bo‘sh</h3>
          <p className="text-matn-och">Katalogdan yoqqan mahsulotlarni savatga qo‘shing.</p>
          <div className="mt-5">
            <Tugma to="/katalog">Katalogga o‘tish</Tugma>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
          <ul className="flex flex-col gap-3">
            {qatorlar.map(({ kalit, mahsulot, soni, rang, razmer }) => {
              const rasmSrc = rasmManzili(mahsulot.rasm)
              const variant = [rang, razmer ? `${razmer} razmer` : ''].filter(Boolean).join(' · ')
              return (
                <li
                  key={kalit}
                  className="grid grid-cols-[64px_1fr] items-center gap-3 rounded-[18px] border border-chiziq bg-oq p-3 sm:grid-cols-[80px_1fr_auto_auto_auto] sm:gap-4 sm:p-4"
                >
                  <Link
                    className="h-20 w-16 overflow-hidden rounded-xl bg-pushti-och sm:h-24 sm:w-20"
                    to={`/mahsulot/${mahsulot.id}`}
                  >
                    {rasmSrc && (
                      <img
                        className="h-full w-full object-cover"
                        src={rasmSrc}
                        alt={mahsulot.nom}
                        width={80}
                        height={100}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </Link>

                  <div className="flex min-w-0 flex-col gap-1">
                    <Link className="font-semibold hover:text-brend" to={`/mahsulot/${mahsulot.id}`}>
                      {mahsulot.nom}
                    </Link>
                    {variant && <span className="text-xs text-matn-och">{variant}</span>}
                    <span className="text-[13px] text-matn-och">{narxFormat(mahsulot.narx)} / dona</span>
                  </div>

                  <div className="col-start-2 flex items-center gap-2 sm:col-start-auto">
                    <button
                      type="button"
                      className="grid size-11 place-items-center rounded-full border border-pushti bg-oq text-brend"
                      onClick={() => ozgartir(kalit, -1)}
                      aria-label="Kamaytirish"
                    >
                      <Minus size={14} />
                    </button>
                    <b className="min-w-4 text-center">{soni}</b>
                    <button
                      type="button"
                      className="grid size-11 place-items-center rounded-full border border-pushti bg-oq text-brend"
                      onClick={() => ozgartir(kalit, 1)}
                      aria-label="Ko‘paytirish"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <strong className="col-start-2 text-base whitespace-nowrap text-brend sm:col-start-auto">
                    {narxFormat(soni * mahsulot.narx)}
                  </strong>

                  <button
                    type="button"
                    className="col-start-2 inline-flex min-h-11 items-center gap-1 justify-self-start rounded-full border border-chiziq bg-fon px-3 text-[13px] font-medium text-brend-toq transition-colors hover:bg-pushti-och sm:col-start-auto"
                    onClick={() => ochirish(kalit)}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                    <span>O‘chirish</span>
                  </button>
                </li>
              )
            })}
          </ul>

          <aside className="rounded-[20px] border border-chiziq bg-oq p-5">
            <h3 className="mb-4 font-sarlavha text-[22px] text-brend-toq">Buyurtma xulosasi</h3>
            <div className="mb-4 flex items-baseline justify-between">
              <span>Jami summa</span>
              <strong className="font-sarlavha text-[22px] text-brend">{narxFormat(jami)}</strong>
            </div>
            <Tugma to="/buyurtma" keng>
              Buyurtma berish
            </Tugma>
          </aside>
        </div>
      )}
    </section>
  )
}
