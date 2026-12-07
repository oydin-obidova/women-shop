import { Link } from 'react-router'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-matn">
        <h1>Ayollar uchun chiroyli tanlov</h1>
        <p>Kiyim, aksessuar va sovg‘alar bir joyda. Yoqqanini savatga qo‘shing.</p>
        <Link className="asosiy-tugma" to="/katalog">Katalogga o‘tish</Link>
      </div>
      <div className="hero-shakl" aria-hidden="true">
        <span className="aylana a1" />
        <span className="aylana a2" />
        <span className="aylana a3" />
      </div>
    </section>
  )
}
