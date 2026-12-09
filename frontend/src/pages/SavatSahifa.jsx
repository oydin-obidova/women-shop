import { Link } from 'react-router'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { narxFormat } from '../utils/narx.js'
import { rasmManzili } from '../utils/rasm.js'

export default function SavatSahifa({ qatorlar, jami, ozgartir, ochirish }) {
  return (
    <section className="sahifa-bolim">
      <div className="katalog-bosh">
        <h2>Savat</h2>
        <span>{qatorlar.reduce((s, q) => s + q.soni, 0)} ta mahsulot</span>
      </div>

      {qatorlar.length === 0 ? (
        <div className="bosh-holat">
          <h3>Savat bo‘sh</h3>
          <p>Katalogdan yoqqan mahsulotlarni savatga qo‘shing.</p>
          <div className="holat-tugma">
            <Link className="asosiy-tugma" to="/katalog">Katalogga o‘tish</Link>
          </div>
        </div>
      ) : (
        <div className="savat-sahifa-tarkib">
          <ul className="savat-sahifa-royxat">
            {qatorlar.map(({ kalit, mahsulot, soni, rang, razmer }) => {
              const rasmSrc = rasmManzili(mahsulot.rasm)
              const variant = [rang, razmer ? `${razmer} razmer` : ''].filter(Boolean).join(' · ')
              return (
                <li key={kalit} className="savat-sahifa-qator">
                  <Link className="savat-sahifa-rasm" to={`/mahsulot/${mahsulot.id}`}>
                    {rasmSrc && <img src={rasmSrc} alt={mahsulot.nom} />}
                  </Link>

                  <div className="savat-sahifa-info">
                    <Link className="karta-nom-havola" to={`/mahsulot/${mahsulot.id}`}>
                      <strong>{mahsulot.nom}</strong>
                    </Link>
                    {variant && <span className="savat-variant">{variant}</span>}
                    <span className="savat-dona-narx">
                      {narxFormat(mahsulot.narx)} / dona
                    </span>
                  </div>

                  <div className="soni">
                    <button
                      type="button"
                      onClick={() => ozgartir(kalit, -1)}
                      aria-label="Kamaytirish"
                    >
                      <Minus size={14} />
                    </button>
                    <b>{soni}</b>
                    <button
                      type="button"
                      onClick={() => ozgartir(kalit, 1)}
                      aria-label="Ko‘paytirish"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <strong className="savat-qator-summa">
                    {narxFormat(soni * mahsulot.narx)}
                  </strong>

                  <button
                    type="button"
                    className="ochirish-tugma"
                    onClick={() => ochirish(kalit)}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                    <span>O‘chirish</span>
                  </button>
                </li>
              )
            })}
          </ul>

          <aside className="savat-xulosa">
            <h3>Buyurtma xulosasi</h3>
            <div className="jami">
              <span>Jami summa</span>
              <strong>{narxFormat(jami)}</strong>
            </div>
            <Link className="asosiy-tugma keng" to="/buyurtma">
              Buyurtma berish
            </Link>
          </aside>
        </div>
      )}
    </section>
  )
}
