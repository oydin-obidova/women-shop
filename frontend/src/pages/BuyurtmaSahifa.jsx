import { useState } from 'react'
import { Link } from 'react-router'
import { narxFormat } from '../utils/narx.js'

function buyurtmaRaqamYarat() {
  return `WS-${Math.floor(100000 + Math.random() * 900000)}`
}

export default function BuyurtmaSahifa({ qatorlar, jami, savatniTozala }) {
  const [ism, setIsm] = useState('')
  const [telefon, setTelefon] = useState('+998 ')
  const [manzil, setManzil] = useState('')
  const [xatolar, setXatolar] = useState({})
  const [yuborilganBuyurtma, setYuborilganBuyurtma] = useState(null)

  function tekshir() {
    const yangiXatolar = {}
    const tozaIsm = ism.trim()
    const harflar = tozaIsm.match(/[a-zA-Z\u0400-\u04FF]/g) || []
    if (harflar.length < 2) {
      yangiXatolar.ism = 'Ism kamida 2 ta harfdan iborat bo‘lishi kerak.'
    }

    const tozaTelefon = telefon.replace(/\s+/g, '')
    if (!/^\+998\d{9}$/.test(tozaTelefon)) {
      yangiXatolar.telefon = 'Telefon +998 va 9 ta raqamdan iborat bo‘lishi kerak.'
    }

    if (manzil.trim().length < 5) {
      yangiXatolar.manzil = 'Manzil kamida 5 ta belgidan iborat bo‘lishi kerak.'
    }

    return yangiXatolar
  }

  function yuborish(e) {
    e.preventDefault()
    const yangiXatolar = tekshir()
    setXatolar(yangiXatolar)

    if (Object.keys(yangiXatolar).length > 0) return

    const tozaIsm = ism.trim()
    const raqam = buyurtmaRaqamYarat()
    const buyurtma = {
      raqam,
      ism: tozaIsm,
      telefon: telefon.replace(/\s+/g, ''),
      manzil: manzil.trim(),
      mahsulotlar: qatorlar.map(({ mahsulot, soni, rang, razmer }) => ({
        id: mahsulot.id,
        nom: mahsulot.nom,
        rang,
        razmer,
        soni,
        narx: mahsulot.narx,
        summa: soni * mahsulot.narx,
      })),
      jami,
    }

    console.log('Buyurtma:', buyurtma)
    savatniTozala()
    setYuborilganBuyurtma({ ism: tozaIsm, raqam })
  }

  if (yuborilganBuyurtma) {
    return (
      <section className="sahifa-bolim">
        <div className="bosh-holat">
          <h3>Rahmat, {yuborilganBuyurtma.ism}!</h3>
          <p className="buyurtma-raqam">
            Buyurtma raqamingiz: <strong>#{yuborilganBuyurtma.raqam}</strong>
          </p>
          <p>Buyurtmangiz qabul qilindi. Tez orada siz bilan bog‘lanamiz.</p>
          <div className="holat-tugma">
            <Link className="asosiy-tugma" to="/katalog">Katalogga qaytish</Link>
          </div>
        </div>
      </section>
    )
  }

  if (qatorlar.length === 0) {
    return (
      <section className="sahifa-bolim">
        <div className="bosh-holat">
          <h3>Savat bo‘sh</h3>
          <p>Buyurtma berish uchun avval katalogdan mahsulot tanlang.</p>
          <div className="holat-tugma">
            <Link className="asosiy-tugma" to="/katalog">Katalogga o‘tish</Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="sahifa-bolim">
      <div className="katalog-bosh">
        <h2>Buyurtma berish</h2>
        <span>Jami: {narxFormat(jami)}</span>
      </div>

      <div className="buyurtma-tarkib">
        <form className="buyurtma-forma" onSubmit={yuborish} noValidate>
          <div className="maydon">
            <label htmlFor="buyurtma-ism">Ism</label>
            <input
              id="buyurtma-ism"
              type="text"
              value={ism}
              onChange={(e) => setIsm(e.target.value)}
              placeholder="Ismingizni kiriting"
              aria-invalid={Boolean(xatolar.ism)}
            />
            {xatolar.ism && <p className="maydon-xato">{xatolar.ism}</p>}
          </div>

          <div className="maydon">
            <label htmlFor="buyurtma-telefon">Telefon</label>
            <input
              id="buyurtma-telefon"
              type="tel"
              value={telefon}
              onChange={(e) => setTelefon(e.target.value)}
              placeholder="+998 90 123 45 67"
              aria-invalid={Boolean(xatolar.telefon)}
            />
            {xatolar.telefon && <p className="maydon-xato">{xatolar.telefon}</p>}
          </div>

          <div className="maydon">
            <label htmlFor="buyurtma-manzil">Manzil</label>
            <input
              id="buyurtma-manzil"
              type="text"
              value={manzil}
              onChange={(e) => setManzil(e.target.value)}
              placeholder="Shahar, tuman, ko‘cha va uy raqami"
              aria-invalid={Boolean(xatolar.manzil)}
            />
            {xatolar.manzil && <p className="maydon-xato">{xatolar.manzil}</p>}
          </div>

          <button type="submit" className="asosiy-tugma keng">
            Buyurtmani tasdiqlash
          </button>
        </form>

        <aside className="savat-xulosa">
          <h3>Tanlangan mahsulotlar</h3>
          <ul className="buyurtma-royxat">
            {qatorlar.map(({ kalit, mahsulot, soni, rang, razmer }) => {
              const variant = [rang, razmer ? `${razmer} razmer` : ''].filter(Boolean).join(' · ')
              return (
                <li key={kalit}>
                  <span>
                    {mahsulot.nom}
                    {variant ? ` (${variant})` : ''} × {soni}
                  </span>
                  <strong>{narxFormat(soni * mahsulot.narx)}</strong>
                </li>
              )
            })}
          </ul>
          <div className="jami">
            <span>Jami</span>
            <strong>{narxFormat(jami)}</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}
