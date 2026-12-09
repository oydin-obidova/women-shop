import { Link } from 'react-router'
import Hero from '../components/Hero.jsx'
import MahsulotlarRoyxati from '../components/MahsulotlarRoyxati.jsx'

export default function BoshSahifa({ mahsulotlar, qoshish, savat, reytinglar, bahoBer }) {
  const mashhurlar = mahsulotlar.filter((m) => m.mashhur)

  return (
    <>
      <Hero />
      <section className="katalog">
        <div className="katalog-bosh">
          <h2>Mashhur mahsulotlar</h2>
          <Link className="katalog-havola" to="/katalog">Barcha mahsulotlar →</Link>
        </div>
        <MahsulotlarRoyxati
          mahsulotlar={mashhurlar}
          bosh={mahsulotlar.length === 0}
          qidiruvBor={false}
          qoshish={qoshish}
          savat={savat}
          reytinglar={reytinglar}
          bahoBer={bahoBer}
        />
      </section>
    </>
  )
}
