import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { Heart, Search, ShoppingBag } from 'lucide-react'

const havolaAsos =
  'inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-pushti-och transition-colors hover:bg-oq/15 hover:text-oq sm:px-4 sm:text-[15px]'

const belgiAsos =
  'relative h-11 min-w-11 items-center justify-center gap-2 rounded-full border-2 border-pushti text-oq transition-colors hover:bg-oq/10'

const belgiSoni =
  'absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-pushti px-1 text-xs font-semibold text-brend-toq'

export default function Header({ qidiruv, setQidiruv, savatSoni, sevimliSoni = 0 }) {
  const location = useLocation()
  const navigate = useNavigate()

  function qidiruvOzgardi(qiymat) {
    setQidiruv(qiymat)
    if (location.pathname !== '/katalog') {
      navigate('/katalog')
    }
  }

  return (
    <header className="sticky top-0 z-20 bg-brend text-oq">
      <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6 md:flex-nowrap md:gap-x-5">
        <Link
          className="order-1 font-sarlavha text-xl font-bold whitespace-nowrap sm:text-2xl"
          to="/"
          aria-label="Women's shop bosh sahifa"
        >
          Women’s shop
        </Link>

        <nav className="order-2 hidden items-center gap-1 md:order-none md:flex" aria-label="Asosiy menyu">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? `${havolaAsos} bg-oq font-semibold text-brend-toq` : havolaAsos
            }
          >
            Bosh sahifa
          </NavLink>
          <NavLink
            to="/katalog"
            className={({ isActive }) =>
              isActive ? `${havolaAsos} bg-oq font-semibold text-brend-toq` : havolaAsos
            }
          >
            Katalog
          </NavLink>
        </nav>

        <label className="order-4 flex h-12 w-full items-center gap-2 rounded-full bg-oq px-4 text-matn-och md:order-none md:ml-auto md:w-auto md:max-w-[380px] md:flex-1">
          <Search size={18} aria-hidden="true" />
          <input
            className="min-w-0 flex-1 border-0 bg-transparent text-matn outline-none placeholder:text-matn-och/75"
            value={qidiruv}
            onChange={(e) => qidiruvOzgardi(e.target.value)}
            placeholder="Mahsulot qidirish"
            aria-label="Mahsulot qidirish"
          />
        </label>

        <div className="order-3 ml-auto flex items-center gap-2 md:order-none md:ml-0">
          <Link
            className={`${belgiAsos} grid place-items-center`}
            to="/sevimlilar"
            aria-label={`Sevimlilar, ${sevimliSoni} ta mahsulot`}
          >
            <Heart size={20} aria-hidden="true" />
            {sevimliSoni > 0 && <b className={belgiSoni}>{sevimliSoni}</b>}
          </Link>

          <Link
            className={`${belgiAsos} inline-flex px-3 md:px-4`}
            to="/savat"
            aria-label={`Savat, ${savatSoni} ta mahsulot`}
          >
            <ShoppingBag size={20} aria-hidden="true" />
            <span className="hidden sm:inline">Savat</span>
            <b className="grid h-5 min-w-5 place-items-center rounded-full bg-pushti px-1 text-xs font-semibold text-brend-toq">
              {savatSoni}
            </b>
          </Link>
        </div>
      </div>
    </header>
  )
}
