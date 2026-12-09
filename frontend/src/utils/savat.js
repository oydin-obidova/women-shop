/** Savatdagi qatorni mahsulot + rang + razmer bo‘yicha ajratuvchi kalit. */
export function savatKaliti({ id, rang = '', razmer = '' }) {
  return `${id}|${rang}|${razmer}`
}
