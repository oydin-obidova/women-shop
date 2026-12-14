export default function Kategoriyalar({ royxat, tanlangan, tanlash }) {
  if (royxat.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kategoriyalar">
      {['Hammasi', ...royxat].map((nom) => {
        const faol = tanlangan === nom
        return (
          <button
            key={nom}
            type="button"
            role="tab"
            aria-selected={faol}
            className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
              faol
                ? 'border-brend bg-brend text-oq'
                : 'border-pushti bg-oq text-brend-toq hover:bg-pushti-och'
            }`}
            onClick={() => tanlash(nom)}
          >
            {nom}
          </button>
        )
      })}
    </div>
  )
}
