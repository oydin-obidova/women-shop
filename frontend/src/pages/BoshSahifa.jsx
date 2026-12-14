import { Link } from 'react-router'
import Hero from '../components/Hero.jsx'
import MahsulotlarRoyxati from '../components/MahsulotlarRoyxati.jsx'

export default function BoshSahifa({
  mahsulotlar,
  qoshish,
  savat,
  reytinglar,
  sevimlilar,
  sevimliAlmashtir,
}) {
  const mashhurlar = mahsulotlar.filter((m) => m.mashhur)

  return (
    <>
      <Hero />
      <section className="pt-14 pb-18">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-sarlavha text-[34px] text-brend-toq">Mashhur mahsulotlar</h2>
          <Link className="text-sm font-semibold text-brend hover:underline sm:text-[15px]" to="/katalog">
            Barcha mahsulotlar →
          </Link>
        </div>
        <MahsulotlarRoyxati
          mahsulotlar={mashhurlar}
          bosh={mahsulotlar.length === 0}
          qidiruvBor={false}
          qoshish={qoshish}
          savat={savat}
          reytinglar={reytinglar}
          sevimlilar={sevimlilar}
          sevimliAlmashtir={sevimliAlmashtir}
        />
      </section>
    </>
  )
}
