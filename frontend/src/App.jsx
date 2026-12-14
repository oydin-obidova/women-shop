import { useEffect, useMemo, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Xabar from './components/Xabar.jsx'
import BoshSahifa from './pages/BoshSahifa.jsx'
import KatalogSahifa from './pages/KatalogSahifa.jsx'
import MahsulotSahifa from './pages/MahsulotSahifa.jsx'
import SavatSahifa from './pages/SavatSahifa.jsx'
import BuyurtmaSahifa from './pages/BuyurtmaSahifa.jsx'
import SevimlilarSahifa from './pages/SevimlilarSahifa.jsx'
import AloqaSahifa from './pages/AloqaSahifa.jsx'
import TopilmadiSahifa from './pages/TopilmadiSahifa.jsx'
import mahsulotlar from './mahsulotlar.json'
import aloqa from './malumot.json'
import { savatKaliti } from './utils/savat.js'
import { useReytinglar } from './utils/reyting.js'
import { useSevimlilar } from './utils/sevimlilar.js'

const KALIT = 'womens-shop-savat'
const XABAR_VAQTI = 2800

function savatniOqish() {
  try {
    const v = JSON.parse(localStorage.getItem(KALIT))
    if (!Array.isArray(v)) return []
    return v
      .filter((q) => q && q.id != null)
      .map((q) => {
        const id = Number(q.id)
        const rang = q.rang || ''
        const razmer = q.razmer || ''
        return {
          id,
          rang,
          razmer,
          soni: Math.max(1, Number(q.soni) || 1),
          kalit: q.kalit || savatKaliti({ id, rang, razmer }),
        }
      })
  } catch {
    return []
  }
}

export default function App() {
  const { pathname } = useLocation()
  const [qidiruv, setQidiruv] = useState('')
  const [kategoriya, setKategoriya] = useState('Hammasi')
  const [savat, setSavat] = useState(savatniOqish)
  const [xabar, setXabar] = useState(null)
  const { reytinglar, bahoBer } = useReytinglar()
  const { sevimlilar, almashtir } = useSevimlilar()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    try { localStorage.setItem(KALIT, JSON.stringify(savat)) } catch { /* ruxsat yo‘q */ }
  }, [savat])

  useEffect(() => {
    if (!xabar) return undefined
    const taymer = setTimeout(() => setXabar(null), XABAR_VAQTI)
    return () => clearTimeout(taymer)
  }, [xabar])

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
        .map((q) => ({ ...q, mahsulot: mahsulotlar.find((m) => m.id === q.id) }))
        .filter((q) => q.mahsulot && q.mahsulot.narx),
    [savat],
  )
  const savatSoni = qatorlar.reduce((s, q) => s + q.soni, 0)
  const jami = qatorlar.reduce((s, q) => s + q.soni * q.mahsulot.narx, 0)

  function qoshish(id, rang = '', razmer = '') {
    setSavat((eski) => {
      const kalit = savatKaliti({ id, rang, razmer })
      const bor = eski.find((q) => q.kalit === kalit)
      return bor
        ? eski.map((q) => (q.kalit === kalit ? { ...q, soni: q.soni + 1 } : q))
        : [...eski, { kalit, id, rang, razmer, soni: 1 }]
    })
    const nom = mahsulotlar.find((m) => m.id === id)?.nom
    if (nom) {
      setXabar({
        matn: `${nom} savatga qo‘shildi`,
        havola: { to: '/savat', matn: 'Savat' },
      })
    }
  }

  function sevimliAlmashtir(id) {
    const bor = sevimlilar.includes(id)
    almashtir(id)
    setXabar(
      bor
        ? { matn: 'Sevimlilardan olib tashlandi', havola: { to: '/sevimlilar', matn: 'Ko‘rish' } }
        : { matn: 'Sevimlilarga qo‘shildi', havola: { to: '/sevimlilar', matn: 'Ko‘rish' } },
    )
  }

  function ozgartir(kalit, farq) {
    setSavat((eski) =>
      eski.map((q) => (q.kalit === kalit ? { ...q, soni: q.soni + farq } : q)).filter((q) => q.soni > 0),
    )
  }

  function ochirish(kalit) {
    setSavat((eski) => eski.filter((q) => q.kalit !== kalit))
  }

  function savatniTozala() {
    setSavat([])
  }

  function tozalash() {
    setQidiruv('')
    setKategoriya('Hammasi')
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        qidiruv={qidiruv}
        setQidiruv={setQidiruv}
        savatSoni={savatSoni}
        sevimliSoni={sevimlilar.length}
      />
      <main className="mx-auto w-full max-w-[1180px] flex-1 px-4 pt-5 sm:px-6 sm:pt-7">
        <Routes>
          <Route
            path="/"
            element={
              <BoshSahifa
                mahsulotlar={mahsulotlar}
                qoshish={qoshish}
                savat={savat}
                reytinglar={reytinglar}
                sevimlilar={sevimlilar}
                sevimliAlmashtir={sevimliAlmashtir}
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
                reytinglar={reytinglar}
                sevimlilar={sevimlilar}
                sevimliAlmashtir={sevimliAlmashtir}
              />
            }
          />
          <Route
            path="/sevimlilar"
            element={
              <SevimlilarSahifa
                mahsulotlar={mahsulotlar}
                qoshish={qoshish}
                savat={savat}
                reytinglar={reytinglar}
                sevimlilar={sevimlilar}
                sevimliAlmashtir={sevimliAlmashtir}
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
                reytinglar={reytinglar}
                bahoBer={bahoBer}
                sevimlilar={sevimlilar}
                sevimliAlmashtir={sevimliAlmashtir}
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
          <Route path="/aloqa" element={<AloqaSahifa aloqa={aloqa} />} />
          <Route path="*" element={<TopilmadiSahifa />} />
        </Routes>
      </main>
      <Footer aloqa={aloqa} />
      <Xabar matn={xabar?.matn} havola={xabar?.havola} yopish={() => setXabar(null)} />
    </div>
  )
}
