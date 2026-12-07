import { useEffect, useMemo, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import BoshSahifa from './pages/BoshSahifa.jsx'
import KatalogSahifa from './pages/KatalogSahifa.jsx'
import MahsulotSahifa from './pages/MahsulotSahifa.jsx'
import SavatSahifa from './pages/SavatSahifa.jsx'
import BuyurtmaSahifa from './pages/BuyurtmaSahifa.jsx'
import TopilmadiSahifa from './pages/TopilmadiSahifa.jsx'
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
  const { pathname } = useLocation()
  const [qidiruv, setQidiruv] = useState('')
  const [kategoriya, setKategoriya] = useState('Hammasi')
  const [savat, setSavat] = useState(savatniOqish)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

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
  }
  function ozgartir(id, farq) {
    setSavat((eski) =>
      eski.map((q) => (q.id === id ? { ...q, soni: q.soni + farq } : q)).filter((q) => q.soni > 0),
    )
  }
  function ochirish(id) {
    setSavat((eski) => eski.filter((q) => q.id !== id))
  }
  function savatniTozala() {
    setSavat([])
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
      />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <BoshSahifa
                mahsulotlar={mahsulotlar}
                qoshish={qoshish}
                savat={savat}
              />
            }
          />
          <Route
            path="/katalog"
            element={
              <KatalogSahifa
                mahsulotlar={korinadigan}
                bosh={mahsulotlar.length === 0}
                qidiruv={qidiruv}
                setQidiruv={setQidiruv}
                kategoriyalar={kategoriyalar}
                kategoriya={kategoriya}
                setKategoriya={setKategoriya}
                tozalash={tozalash}
                qoshish={qoshish}
                savat={savat}
              />
            }
          />
          <Route
            path="/mahsulot/:id"
            element={
              <MahsulotSahifa
                mahsulotlar={mahsulotlar}
                qoshish={qoshish}
                savat={savat}
              />
            }
          />
          <Route
            path="/savat"
            element={
              <SavatSahifa
                qatorlar={qatorlar}
                jami={jami}
                ozgartir={ozgartir}
                ochirish={ochirish}
              />
            }
          />
          <Route
            path="/buyurtma"
            element={
              <BuyurtmaSahifa
                qatorlar={qatorlar}
                jami={jami}
                savatniTozala={savatniTozala}
              />
            }
          />
          <Route path="*" element={<TopilmadiSahifa />} />
        </Routes>
      </main>
      <Footer aloqa={aloqa} />
    </div>
  )
}
