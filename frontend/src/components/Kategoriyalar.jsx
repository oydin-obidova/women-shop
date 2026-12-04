export default function Kategoriyalar({ royxat, tanlangan, tanlash }) {
  if (royxat.length === 0) return null
  return (
    <div className="kategoriyalar" role="tablist" aria-label="Kategoriyalar">
      {['Hammasi', ...royxat].map((nom) => (
        <button
          key={nom}
          role="tab"
          aria-selected={tanlangan === nom}
          className={tanlangan === nom ? 'faol' : ''}
          onClick={() => tanlash(nom)}
        >
          {nom}
        </button>
      ))}
    </div>
  )
}
