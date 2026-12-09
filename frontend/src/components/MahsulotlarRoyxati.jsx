import MahsulotKartasi from './MahsulotKartasi.jsx'

export default function MahsulotlarRoyxati({
  mahsulotlar,
  bosh,
  qidiruvBor,
  tozalash,
  qoshish,
  savat = [],
  reytinglar = {},
  bahoBer,
}) {
  if (mahsulotlar.length === 0) {
    const boshKatalog = bosh && !qidiruvBor
    return (
      <div className="bosh-holat">
        <h3>{boshKatalog ? 'Katalog hozircha bo‘sh' : 'Hech narsa topilmadi.'}</h3>
        <p>
          {boshKatalog
            ? 'Mahsulotlar qo‘shilgach, shu yerda ko‘rinadi.'
            : 'Boshqa nom yoki toifa bilan qidirib ko‘ring.'}
        </p>
        {qidiruvBor && <button className="matn-tugma" onClick={tozalash}>Filtrlarni tozalash</button>}
      </div>
    )
  }

  return (
    <div className="mahsulot-setka">
      {mahsulotlar.map((m) => {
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
            bahoBer={bahoBer}
          />
        )
      })}
    </div>
  )
}
