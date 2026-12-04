import MahsulotKartasi from './MahsulotKartasi.jsx'

export default function MahsulotlarRoyxati({ mahsulotlar, bosh, qidiruvBor, tozalash, qoshish }) {
  if (mahsulotlar.length === 0) {
    return (
      <div className="bosh-holat">
        <h3>{bosh ? 'Katalog hozircha bo‘sh' : 'Mahsulot topilmadi'}</h3>
        <p>
          {bosh
            ? 'Mahsulotlar qo‘shilgach, shu yerda ko‘rinadi.'
            : 'Boshqa nom yoki kategoriya bilan qidirib ko‘ring.'}
        </p>
        {qidiruvBor && <button className="matn-tugma" onClick={tozalash}>Filtrlarni tozalash</button>}
      </div>
    )
  }
  return (
    <div className="mahsulot-setka">
      {mahsulotlar.map((m) => (
        <MahsulotKartasi key={m.id} mahsulot={m} qoshish={qoshish} />
      ))}
    </div>
  )
}
