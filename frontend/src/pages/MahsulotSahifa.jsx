import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import MahsulotlarRoyxati from '../components/MahsulotlarRoyxati.jsx'
import Reyting from '../components/Reyting.jsx'
import { narxFormat } from '../utils/narx.js'
import { rasmManzili } from '../utils/rasm.js'

export default function MahsulotSahifa({ mahsulotlar, qoshish, savat, reytinglar = {}, bahoBer }) {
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
      <section className="sahifa-bolim">
        <div className="bosh-holat">
          <h3>Mahsulot topilmadi</h3>
          <p>So‘ralgan mahsulot katalogda mavjud emas.</p>
          <div className="holat-tugma">
            <Link className="asosiy-tugma" to="/katalog">Katalogga qaytish</Link>
          </div>
        </div>
      </section>
    )
  }

  const rasmSrc = rasmManzili(mahsulot.rasm)
  const ranglar = mahsulot.ranglar || []
  const razmerlar = mahsulot.razmerlar || []
  const reyting = reytinglar[mahsulot.id]
  const savatdagiSoni = savat
    .filter((q) => q.id === mahsulot.id)
    .reduce((s, q) => s + q.soni, 0)
  const oxshash = mahsulotlar
    .filter((m) => m.id !== mahsulot.id && m.kategoriya === mahsulot.kategoriya)
    .slice(0, 3)

  return (
    <section className="sahifa-bolim">
      <Link className="orqaga-havola" to="/katalog">
        <ArrowLeft size={17} aria-hidden="true" />
        <span>Katalogga qaytish</span>
      </Link>

      <div className="mahsulot-tafsilot">
        <div className="mahsulot-rasm-katta">
          {rasmSrc ? (
            <img src={rasmSrc} alt={mahsulot.nom} />
          ) : (
            <span>Rasm yo‘q</span>
          )}
        </div>

        <div className="mahsulot-malumot">
          {mahsulot.kategoriya && (
            <p className="karta-kategoriya">{mahsulot.kategoriya}</p>
          )}
          <h1>{mahsulot.nom}</h1>
          <strong className="mahsulot-narx-katta">
            {mahsulot.narx ? narxFormat(mahsulot.narx) : 'Narx kiritilmagan'}
          </strong>

          <div className="mahsulot-baho">
            <Reyting
              jami={reyting?.jami || 0}
              soni={reyting?.soni || 0}
              mening={reyting?.mening || 0}
              onChange={bahoBer ? (q) => bahoBer(mahsulot.id, q) : undefined}
              hajm={22}
            />
            {reyting?.mening ? (
              <span className="eslatma">Siz {reyting.mening} yulduz berdingiz</span>
            ) : (
              <span className="eslatma">Yulduzni bosib mahsulotni baholang</span>
            )}
          </div>

          {mahsulot.tavsif && <p className="mahsulot-tavsif-katta">{mahsulot.tavsif}</p>}

          {ranglar.length > 0 && (
            <div className="tanlov">
              <span className="tanlov-nom">Rang: <b>{rang}</b></span>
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
            </div>
          )}

          {razmerlar.length > 0 && (
            <div className="tanlov">
              <span className="tanlov-nom">Razmer: <b>{razmer}</b></span>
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
            </div>
          )}

          <div className="mahsulot-amallar">
            <button
              type="button"
              className="asosiy-tugma mahsulot-savat-tugma"
              onClick={() => qoshish(mahsulot.id, rang, razmer)}
              disabled={!mahsulot.narx}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              <span>Savatga qo‘shish</span>
              {savatdagiSoni > 0 && <b>{savatdagiSoni}</b>}
            </button>

            {savatdagiSoni > 0 && (
              <Link className="ikkilamchi-tugma" to="/savat">
                Savatga o‘tish
              </Link>
            )}
          </div>
        </div>
      </div>

      {oxshash.length > 0 && (
        <div className="oxshash-bolim">
          <div className="katalog-bosh">
            <h2>O‘xshash mahsulotlar</h2>
            <Link className="katalog-havola" to="/katalog">Barchasi →</Link>
          </div>
          <MahsulotlarRoyxati
            mahsulotlar={oxshash}
            bosh={false}
            qidiruvBor={false}
            qoshish={qoshish}
            savat={savat}
            reytinglar={reytinglar}
            bahoBer={bahoBer}
          />
        </div>
      )}
    </section>
  )
}
