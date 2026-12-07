import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { narxFormat } from '../utils/narx.js'
import { rasmManzili } from '../utils/rasm.js'

export default function Savatcha({ ochiq, yopish, qatorlar, jami, ozgartir, ochirish, aloqa }) {
  return (
    <>
      <div className={`parda ${ochiq ? 'korinadi' : ''}`} onClick={yopish} />
      <aside className={`savat ${ochiq ? 'ochiq' : ''}`} aria-hidden={!ochiq} aria-label="Savat">
        <div className="savat-bosh">
          <h2>Savat</h2>
          <button className="ikon-tugma" onClick={yopish} aria-label="Yopish"><X size={20} /></button>
        </div>

        {qatorlar.length === 0 ? (
          <p className="savat-bosh-matn">Savat bo‘sh. Katalogdan mahsulot tanlang.</p>
        ) : (
          <ul className="savat-royxat">
            {qatorlar.map(({ mahsulot, soni }) => (
              <li key={mahsulot.id}>
                <div className="savat-rasm">
                  {mahsulot.rasm && <img src={rasmManzili(mahsulot.rasm)} alt="" />}
                </div>
                <div className="savat-info">
                  <strong>{mahsulot.nom}</strong>
                  <span>{narxFormat(mahsulot.narx)}</span>
                  <div className="soni">
                    <button onClick={() => ozgartir(mahsulot.id, -1)} aria-label="Kamaytirish"><Minus size={14} /></button>
                    <b>{soni}</b>
                    <button onClick={() => ozgartir(mahsulot.id, 1)} aria-label="Ko‘paytirish"><Plus size={14} /></button>
                  </div>
                </div>
                <button className="ikon-tugma" onClick={() => ochirish(mahsulot.id)} aria-label="O‘chirish"><Trash2 size={17} /></button>
              </li>
            ))}
          </ul>
        )}

        {qatorlar.length > 0 && (
          <div className="savat-past">
            <div className="jami"><span>Jami</span><strong>{narxFormat(jami)}</strong></div>
            {aloqa.telefon ? (
              <a className="asosiy-tugma keng" href={`tel:${aloqa.telefon.replace(/\s/g, '')}`}>Buyurtma uchun qo‘ng‘iroq qilish</a>
            ) : (
              <p className="eslatma">Buyurtma berish uchun aloqa raqami hali kiritilmagan.</p>
            )}
          </div>
        )}
      </aside>
    </>
  )
}
