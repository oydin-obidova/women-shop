import { Link, useParams } from 'react-router'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import MahsulotlarRoyxati from '../components/MahsulotlarRoyxati.jsx'
import { narxFormat } from '../utils/narx.js'
import { rasmManzili } from '../utils/rasm.js'

export default function MahsulotSahifa({ mahsulotlar, qoshish, savat }) {
  const { id } = useParams()
  const mahsulot = mahsulotlar.find((m) => String(m.id) === id)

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
  const savatdagi = savat.find((q) => q.id === mahsulot.id)
  const savatdagiSoni = savatdagi ? savatdagi.soni : 0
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
          {mahsulot.tavsif && <p className="mahsulot-tavsif-katta">{mahsulot.tavsif}</p>}

          <div className="mahsulot-amallar">
            <button
              type="button"
              className="asosiy-tugma mahsulot-savat-tugma"
              onClick={() => qoshish(mahsulot.id)}
              disabled={!mahsulot.narx}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              <span>Savatga</span>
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
          />
        </div>
      )}
    </section>
  )
}
