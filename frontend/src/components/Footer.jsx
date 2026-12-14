export default function Footer({ aloqa }) {
  return (
    <footer className="bg-brend-toq text-pushti-och">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col items-start gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <strong className="font-sarlavha text-xl font-bold text-oq">Women’s shop</strong>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {aloqa.telefon && (
            <a className="hover:text-oq" href={`tel:${aloqa.telefon.replace(/\s/g, '')}`}>
              {aloqa.telefon}
            </a>
          )}
          {aloqa.telegram && (
            <a className="hover:text-oq" href={aloqa.telegram} target="_blank" rel="noreferrer">
              Telegram
            </a>
          )}
          {aloqa.manzil && <span>{aloqa.manzil}</span>}
        </div>
        <p className="text-[13px] opacity-80">© {new Date().getFullYear()} Women’s shop</p>
      </div>
    </footer>
  )
}
