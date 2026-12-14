import Tugma from '../components/Tugma.jsx'

export default function TopilmadiSahifa() {
  return (
    <section className="pt-3 pb-18">
      <div className="rounded-[20px] border-2 border-dashed border-pushti bg-oq px-6 py-14 text-center">
        <h3 className="mb-2 font-sarlavha text-[22px] text-brend-toq">Sahifa topilmadi</h3>
        <p className="text-matn-och">Kiritilgan manzil mavjud emas yoki ko‘chirilgan.</p>
        <div className="mt-5">
          <Tugma to="/">Bosh sahifaga qaytish</Tugma>
        </div>
      </div>
    </section>
  )
}
