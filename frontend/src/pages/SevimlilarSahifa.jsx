import { Heart } from 'lucide-react'
import MahsulotlarRoyxati from '../components/MahsulotlarRoyxati.jsx'
import Tugma from '../components/Tugma.jsx'

export default function SevimlilarSahifa({
  mahsulotlar,
  qoshish,
  savat,
  reytinglar,
  sevimlilar,
  sevimliAlmashtir,
}) {
  const tanlanganlar = mahsulotlar.filter((m) => sevimlilar.includes(m.id))

  return (
    <section className="pt-14 pb-18">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="font-sarlavha text-[34px] text-brend-toq">Sevimlilar</h2>
        <span className="text-sm text-matn-och">{tanlanganlar.length} ta mahsulot</span>
      </div>

      {tanlanganlar.length === 0 ? (
        <div className="rounded-[20px] border-2 border-dashed border-pushti bg-oq px-6 py-14 text-center">
          <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-pushti-och text-brend">
            <Heart size={26} aria-hidden="true" />
          </span>
          <h3 className="mb-2 font-sarlavha text-[22px] text-brend-toq">Sevimlilar bo‘sh</h3>
          <p className="text-matn-och">
            Katalogda yurak belgisini bosib yoqqan mahsulotlaringizni shu yerga saqlang.
          </p>
          <div className="mt-5">
            <Tugma to="/katalog">Katalogga o‘tish</Tugma>
          </div>
        </div>
      ) : (
        <MahsulotlarRoyxati
          mahsulotlar={tanlanganlar}
          bosh={false}
          qidiruvBor={false}
          qoshish={qoshish}
          savat={savat}
          reytinglar={reytinglar}
          sevimlilar={sevimlilar}
          sevimliAlmashtir={sevimliAlmashtir}
        />
      )}
    </section>
  )
}
