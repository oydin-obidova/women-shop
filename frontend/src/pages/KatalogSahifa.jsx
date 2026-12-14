import { useMemo, useState } from 'react'
import Filtr from '../components/Filtr.jsx'
import MahsulotlarRoyxati from '../components/MahsulotlarRoyxati.jsx'

function narxQiymati(m) {
  return Number(m.narx) || 0
}

export default function KatalogSahifa({
  mahsulotlar,
  bosh,
  qidiruv,
  setQidiruv,
  kategoriyalar,
  kategoriya,
  setKategoriya,
  tozalash,
  qoshish,
  savat,
  reytinglar,
  sevimlilar,
  sevimliAlmashtir,
}) {
  const [saralash, setSaralash] = useState('standart')

  const tartiblangan = useMemo(() => {
    const nusxa = [...mahsulotlar]
    if (saralash === 'arzon') {
      return nusxa.sort((a, b) => (narxQiymati(a) || Infinity) - (narxQiymati(b) || Infinity))
    }
    if (saralash === 'qimmat') {
      return nusxa.sort((a, b) => (narxQiymati(b) || 0) - (narxQiymati(a) || 0))
    }
    if (saralash === 'nom') {
      return nusxa.sort((a, b) => a.nom.localeCompare(b.nom, 'uz'))
    }
    return nusxa
  }, [mahsulotlar, saralash])

  return (
    <section className="pt-14 pb-18">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="font-sarlavha text-[34px] text-brend-toq">Katalog</h2>
        <span className="text-sm text-matn-och">{mahsulotlar.length} ta mahsulot</span>
      </div>
      <Filtr
        qidiruv={qidiruv}
        setQidiruv={setQidiruv}
        kategoriyalar={kategoriyalar}
        kategoriya={kategoriya}
        setKategoriya={setKategoriya}
        saralash={saralash}
        setSaralash={setSaralash}
      />
      <MahsulotlarRoyxati
        mahsulotlar={tartiblangan}
        bosh={bosh}
        qidiruvBor={qidiruv !== '' || kategoriya !== 'Hammasi'}
        tozalash={tozalash}
        qoshish={qoshish}
        savat={savat}
        reytinglar={reytinglar}
        sevimlilar={sevimlilar}
        sevimliAlmashtir={sevimliAlmashtir}
      />
    </section>
  )
}
