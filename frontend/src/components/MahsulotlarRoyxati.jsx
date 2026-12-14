import MahsulotKartasi from './MahsulotKartasi.jsx'

export default function MahsulotlarRoyxati({
  mahsulotlar,
  bosh,
  qidiruvBor,
  tozalash,
  qoshish,
  savat = [],
  reytinglar = {},
  sevimlilar = [],
  sevimliAlmashtir,
}) {
  if (mahsulotlar.length === 0) {
    const boshKatalog = bosh && !qidiruvBor
    return (
      <div className="rounded-[20px] border-2 border-dashed border-pushti bg-oq px-6 py-14 text-center">
        <h3 className="mb-2 font-sarlavha text-[22px] text-brend-toq">
          {boshKatalog ? 'Katalog hozircha bo‘sh' : 'Hech narsa topilmadi.'}
        </h3>
        <p className="text-matn-och">
          {boshKatalog
            ? 'Mahsulotlar qo‘shilgach, shu yerda ko‘rinadi.'
            : 'Boshqa nom yoki toifa bilan qidirib ko‘ring.'}
        </p>
        {qidiruvBor && (
          <button
            type="button"
            className="mt-4 min-h-11 font-semibold text-brend underline"
            onClick={tozalash}
          >
            Filtrlarni tozalash
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {mahsulotlar.map((m, indeks) => {
        const savatdagiSoni = savat
          .filter((q) => q.id === m.id)
          .reduce((s, q) => s + q.soni, 0)

        return (
          <MahsulotKartasi
            key={m.id}
            mahsulot={m}
            qoshish={qoshish}
            savatdagiSoni={savatdagiSoni}
            reyting={reytinglar[m.id]}
            sevimli={sevimlilar.includes(m.id)}
            sevimliAlmashtir={sevimliAlmashtir}
            darhol={indeks < 4}
          />
        )
      })}
    </div>
  )
}
