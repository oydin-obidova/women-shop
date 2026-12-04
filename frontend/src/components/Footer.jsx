export default function Footer({ aloqa }) {
  return (
    <footer className="footer">
      <strong className="logo">Women’s shop</strong>
      <div className="footer-aloqa">
        {aloqa.telefon && <a href={`tel:${aloqa.telefon.replace(/\s/g, '')}`}>{aloqa.telefon}</a>}
        {aloqa.telegram && <a href={aloqa.telegram} target="_blank" rel="noreferrer">Telegram</a>}
        {aloqa.manzil && <span>{aloqa.manzil}</span>}
      </div>
      <p>© {new Date().getFullYear()} Women’s shop</p>
    </footer>
  )
}
