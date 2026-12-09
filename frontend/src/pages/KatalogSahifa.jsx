import Filtr from '../components/Filtr.jsx'
import MahsulotlarRoyxati from '../components/MahsulotlarRoyxati.jsx'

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
  bahoBer,
}) {
  return (
    <section className="katalog">
      <div className="katalog-bosh">
        <h2>Katalog</h2>
        <span>{mahsulotlar.length} ta mahsulot</span>
      </div>
      <Filtr
        qidiruv={qidiruv}
        setQidiruv={setQidiruv}
        kategoriyalar={kategoriyalar}
        kategoriya={kategoriya}
        setKategoriya={setKategoriya}
      />
      <MahsulotlarRoyxati
        mahsulotlar={mahsulotlar}
        bosh={bosh}
        qidiruvBor={qidiruv !== '' || kategoriya !== 'Hammasi'}
        tozalash={tozalash}
        qoshish={qoshish}
        savat={savat}
        reytinglar={reytinglar}
        bahoBer={bahoBer}
      />
    </section>
  )
}
