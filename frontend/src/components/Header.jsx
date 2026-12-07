import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { Search, ShoppingBag } from 'lucide-react'

export default function Header({ qidiruv, setQidiruv, savatSoni }) {
  const location = useLocation()
  const navigate = useNavigate()

  function qidiruvOzgardi(qiymat) {
    setQidiruv(qiymat)
    if (location.pathname !== '/katalog') {
      navigate('/katalog')
    }
  }

  return (
    <header className="header">
      <Link className="logo" to="/" aria-label="Women's shop bosh sahifa">Women’s shop</Link>
      <nav className="menyu" aria-label="Asosiy menyu">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'menyu-havola faol' : 'menyu-havola')}
        >
          Bosh sahifa
        </NavLink>
        <NavLink
          to="/katalog"
          className={({ isActive }) => (isActive ? 'menyu-havola faol' : 'menyu-havola')}
        >
          Katalog
        </NavLink>
      </nav>
      <label className="qidiruv">
        <Search size={18} aria-hidden="true" />
        <input
          value={qidiruv}
          onChange={(e) => qidiruvOzgardi(e.target.value)}
          placeholder="Mahsulot qidirish"
          aria-label="Mahsulot qidirish"
        />
      </label>
      <Link className="savat-tugma" to="/savat" aria-label={`Savat, ${savatSoni} ta mahsulot`}>
        <ShoppingBag size={20} aria-hidden="true" />
        <span>Savat</span>
        <b>{savatSoni}</b>
      </Link>
    </header>
  )
}
