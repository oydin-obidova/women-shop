import { useState } from 'react'
import { narxFormat } from '../utils/narx.js'
import Tugma from '../components/Tugma.jsx'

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
      <section className="pt-3 pb-18">
        <div className="rounded-[20px] border-2 border-dashed border-pushti bg-oq px-6 py-14 text-center">
          <h3 className="mb-2 font-sarlavha text-[22px] text-brend-toq">Rahmat, {yuborilganBuyurtma.ism}!</h3>
          <p className="mt-2 text-base text-matn">
            Buyurtma raqamingiz: <strong className="text-lg text-brend">#{yuborilganBuyurtma.raqam}</strong>
          </p>
          <p className="mt-1 text-matn-och">Buyurtmangiz qabul qilindi. Tez orada siz bilan bog‘lanamiz.</p>
          <div className="mt-5">
            <Tugma to="/katalog">Katalogga qaytish</Tugma>
          </div>
        </div>
      </section>
    )
  }

  if (qatorlar.length === 0) {
    return (
      <section className="pt-3 pb-18">
        <div className="rounded-[20px] border-2 border-dashed border-pushti bg-oq px-6 py-14 text-center">
          <h3 className="mb-2 font-sarlavha text-[22px] text-brend-toq">Savat bo‘sh</h3>
          <p className="text-matn-och">Buyurtma berish uchun avval katalogdan mahsulot tanlang.</p>
          <div className="mt-5">
            <Tugma to="/katalog">Katalogga o‘tish</Tugma>
          </div>
        </div>
      </section>
    )
  }

  const maydonSinf = (xato) =>
    `h-12 w-full min-w-0 rounded-xl border bg-fon px-4 text-matn outline-none transition-colors focus:border-brend ${
      xato ? 'border-xato' : 'border-chiziq'
    }`

  return (
    <section className="pt-3 pb-18">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="font-sarlavha text-[34px] text-brend-toq">Buyurtma berish</h2>
        <span className="text-sm text-matn-och">Jami: {narxFormat(jami)}</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
        <form className="flex flex-col gap-4 rounded-[20px] border border-chiziq bg-oq p-5" onSubmit={yuborish} noValidate>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-matn" htmlFor="buyurtma-ism">
              Ism
            </label>
            <input
              className={maydonSinf(xatolar.ism)}
              id="buyurtma-ism"
              type="text"
              value={ism}
              onChange={(e) => setIsm(e.target.value)}
              placeholder="Ismingizni kiriting"
              aria-invalid={Boolean(xatolar.ism)}
            />
            {xatolar.ism && <p className="text-[13px] font-medium text-xato">{xatolar.ism}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-matn" htmlFor="buyurtma-telefon">
              Telefon
            </label>
            <input
              className={maydonSinf(xatolar.telefon)}
              id="buyurtma-telefon"
              type="tel"
              value={telefon}
              onChange={(e) => setTelefon(e.target.value)}
              placeholder="+998 90 123 45 67"
              aria-invalid={Boolean(xatolar.telefon)}
            />
            {xatolar.telefon && <p className="text-[13px] font-medium text-xato">{xatolar.telefon}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-matn" htmlFor="buyurtma-manzil">
              Manzil
            </label>
            <input
              className={maydonSinf(xatolar.manzil)}
              id="buyurtma-manzil"
              type="text"
              value={manzil}
              onChange={(e) => setManzil(e.target.value)}
              placeholder="Shahar, tuman, ko‘cha va uy raqami"
              aria-invalid={Boolean(xatolar.manzil)}
            />
            {xatolar.manzil && <p className="text-[13px] font-medium text-xato">{xatolar.manzil}</p>}
          </div>

          <Tugma type="submit" keng>
            Buyurtmani tasdiqlash
          </Tugma>
        </form>

        <aside className="rounded-[20px] border border-chiziq bg-oq p-5">
          <h3 className="mb-4 font-sarlavha text-[22px] text-brend-toq">Tanlangan mahsulotlar</h3>
          <ul className="mb-4 flex flex-col gap-2 border-b border-chiziq pb-4">
            {qatorlar.map(({ kalit, mahsulot, soni, rang, razmer }) => {
              const variant = [rang, razmer ? `${razmer} razmer` : ''].filter(Boolean).join(' · ')
              return (
                <li key={kalit} className="flex justify-between gap-3 text-sm">
                  <span className="min-w-0">
                    {mahsulot.nom}
                    {variant ? ` (${variant})` : ''} × {soni}
                  </span>
                  <strong className="whitespace-nowrap text-matn">{narxFormat(soni * mahsulot.narx)}</strong>
                </li>
              )
            })}
          </ul>
          <div className="flex items-baseline justify-between">
            <span>Jami</span>
            <strong className="font-sarlavha text-[22px] text-brend">{narxFormat(jami)}</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}
