import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Filtr from './components/Filtr.jsx'
import MahsulotlarRoyxati from './components/MahsulotlarRoyxati.jsx'
import Savatcha from './components/Savatcha.jsx'
import Footer from './components/Footer.jsx'
import mahsulotlar from './mahsulotlar.json'
import aloqa from './malumot.json'

const KALIT = 'womens-shop-savat'

function savatniOqish() {
  try {
    const v = JSON.parse(localStorage.getItem(KALIT))
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

export default function App() {
  const [qidiruv, setQidiruv] = useState('')
  const [kategoriya, setKategoriya] = useState('Hammasi')
  const [savat, setSavat] = useState(savatniOqish)
  const [savatOchiq, setSavatOchiq] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(KALIT, JSON.stringify(savat)) } catch { /* ruxsat yo‘q */ }
  }, [savat])

  const kategoriyalar = useMemo(
    () => [...new Set(mahsulotlar.map((m) => m.kategoriya).filter(Boolean))],
    [],
  )

  const korinadigan = useMemo(() => {
    const q = qidiruv.trim().toLowerCase()
    return mahsulotlar.filter(
      (m) =>
        (kategoriya === 'Hammasi' || m.kategoriya === kategoriya) &&
        (!q || m.nom.toLowerCase().includes(q)),
    )
  }, [qidiruv, kategoriya])

  const qatorlar = useMemo(
    () =>
      savat
        .map(({ id, soni }) => ({ mahsulot: mahsulotlar.find((m) => m.id === id), soni }))
        .filter((q) => q.mahsulot && q.mahsulot.narx),
    [savat],
  )
  const savatSoni = qatorlar.reduce((s, q) => s + q.soni, 0)
  const jami = qatorlar.reduce((s, q) => s + q.soni * q.mahsulot.narx, 0)

  function qoshish(id) {
    setSavat((eski) =>
      eski.some((q) => q.id === id)
        ? eski.map((q) => (q.id === id ? { ...q, soni: q.soni + 1 } : q))
        : [...eski, { id, soni: 1 }],
    )
    setSavatOchiq(true)
  }
  function ozgartir(id, farq) {
    setSavat((eski) =>
      eski.map((q) => (q.id === id ? { ...q, soni: q.soni + farq } : q)).filter((q) => q.soni > 0),
    )
  }
  function ochirish(id) {
    setSavat((eski) => eski.filter((q) => q.id !== id))
  }
  function tozalash() {
    setQidiruv('')
    setKategoriya('Hammasi')
  }

  return (
    <div className="sahifa">
      <Header
        qidiruv={qidiruv}
        setQidiruv={setQidiruv}
        savatSoni={savatSoni}
        savatniOchish={() => setSavatOchiq(true)}
      />
      <main>
        <Hero />
        <section className="katalog" id="katalog">
          <div className="katalog-bosh">
            <h2>Katalog</h2>
            <span>{korinadigan.length} ta mahsulot</span>
          </div>
          <Filtr
            qidiruv={qidiruv}
            setQidiruv={setQidiruv}
            kategoriyalar={kategoriyalar}
            kategoriya={kategoriya}
            setKategoriya={setKategoriya}
          />
          <MahsulotlarRoyxati
            mahsulotlar={korinadigan}
            bosh={mahsulotlar.length === 0}
            qidiruvBor={qidiruv !== '' || kategoriya !== 'Hammasi'}
            tozalash={tozalash}
            qoshish={qoshish}
            savat={savat}
          />
        </section>
      </main>
      <Footer aloqa={aloqa} />
      <Savatcha
        ochiq={savatOchiq}
        yopish={() => setSavatOchiq(false)}
        qatorlar={qatorlar}
        jami={jami}
        ozgartir={ozgartir}
        ochirish={ochirish}
        aloqa={aloqa}
      />
    </div>
  )
}
