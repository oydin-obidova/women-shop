import { Check, X } from 'lucide-react'
import { Link } from 'react-router'

/**
 * Qisqa bildirishnoma (toast): savatga yoki sevimlilarga qo‘shilganda ko‘rinadi.
 * `matn` bo‘sh bo‘lsa hech narsa chiqmaydi. `havola` — { to, matn } ko‘rinishida ixtiyoriy havola.
 */
export default function Xabar({ matn, havola, yopish }) {
  if (!matn) return null

  return (
    <div
      className="fixed inset-x-4 bottom-5 z-50 mx-auto flex max-w-[420px] items-center gap-3 rounded-full border border-chiziq bg-oq px-4 py-3 shadow-[0_12px_32px_rgba(58,18,32,0.18)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:left-auto sm:mx-0"
      role="status"
      aria-live="polite"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-pushti-och text-brend-toq">
        <Check size={18} aria-hidden="true" />
      </span>
      <p className="min-w-0 flex-1 text-sm font-medium text-matn">{matn}</p>
      {havola && (
        <Link className="text-sm font-semibold whitespace-nowrap text-brend hover:underline" to={havola.to}>
          {havola.matn}
        </Link>
      )}
      <button
        type="button"
        className="grid size-11 shrink-0 place-items-center rounded-full text-matn-och transition-colors hover:bg-fon hover:text-brend"
        onClick={yopish}
        aria-label="Bildirishnomani yopish"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
