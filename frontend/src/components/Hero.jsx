import Tugma from './Tugma.jsx'

export default function Hero() {
  return (
    <section className="relative grid overflow-hidden rounded-[28px] bg-gradient-to-br from-pushti-och to-pushti p-6 sm:p-10 lg:min-h-[380px] lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-[6%] lg:py-14">
      <div className="relative z-10 max-w-[520px]">
        <h1 className="mb-4 font-sarlavha text-[clamp(34px,5vw,56px)] leading-[1.1] text-brend-toq">
          Ayollar uchun chiroyli tanlov
        </h1>
        <p className="mb-7 text-lg leading-relaxed text-matn">
          Kiyim, aksessuar va sovg‘alar bir joyda. Yoqqanini savatga qo‘shing.
        </p>
        <Tugma to="/katalog">Katalogga o‘tish</Tugma>
      </div>

      <div className="relative hidden h-[300px] lg:block" aria-hidden="true">
        <span className="absolute top-2 right-[8%] size-[260px] rounded-full bg-brend" />
        <span className="absolute right-[38%] bottom-0 size-[150px] rounded-full bg-oq opacity-85" />
        <span className="absolute right-[2%] bottom-5 size-[70px] rounded-full bg-brend-toq" />
      </div>
    </section>
  )
}
