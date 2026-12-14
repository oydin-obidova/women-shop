import { ArrowDownUp } from 'lucide-react'

export const saralashTurlari = [
  { qiymat: 'standart', nom: 'Standart' },
  { qiymat: 'arzon', nom: 'Arzonidan' },
  { qiymat: 'qimmat', nom: 'Qimmatidan' },
  { qiymat: 'nom', nom: 'Nom: A–Z' },
]

export default function Saralash({ qiymat, ozgartir }) {
  return (
    <label className="flex min-h-11 items-center gap-2 rounded-full border border-chiziq bg-oq px-3 text-sm text-matn-och">
      <ArrowDownUp size={16} aria-hidden="true" />
      <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Saralash</span>
      <select
        className="min-w-0 flex-1 cursor-pointer border-0 bg-transparent py-2 text-sm font-medium text-matn outline-none sm:flex-none"
        value={qiymat}
        onChange={(e) => ozgartir(e.target.value)}
        aria-label="Mahsulotlarni saralash"
      >
        {saralashTurlari.map((t) => (
          <option key={t.qiymat} value={t.qiymat}>
            {t.nom}
          </option>
        ))}
      </select>
    </label>
  )
}
