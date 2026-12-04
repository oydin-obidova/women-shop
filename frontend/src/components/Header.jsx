import { Search, ShoppingBag } from 'lucide-react'

export default function Header({ qidiruv, setQidiruv, savatSoni, savatniOchish }) {
  return (
    <header className="header">
      <a className="logo" href="#" aria-label="Women's shop bosh sahifa">Women’s shop</a>
      <label className="qidiruv">
        <Search size={18} />
        <input
          value={qidiruv}
          onChange={(e) => setQidiruv(e.target.value)}
          placeholder="Mahsulot qidirish"
          aria-label="Mahsulot qidirish"
        />
      </label>
      <button className="savat-tugma" onClick={savatniOchish} aria-label={`Savat, ${savatSoni} ta mahsulot`}>
        <ShoppingBag size={20} />
        <span>Savat</span>
        <b>{savatSoni}</b>
      </button>
    </header>
  )
}
