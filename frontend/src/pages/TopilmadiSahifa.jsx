import { Link } from 'react-router'

export default function TopilmadiSahifa() {
  return (
    <section className="sahifa-bolim">
      <div className="bosh-holat">
        <h3>Sahifa topilmadi</h3>
        <p>Kiritilgan manzil mavjud emas yoki ko‘chirilgan.</p>
        <div className="holat-tugma">
          <Link className="asosiy-tugma" to="/">Bosh sahifaga qaytish</Link>
        </div>
      </div>
    </section>
  )
}
