import { Clock, MapPin, Phone, Send } from 'lucide-react'
import Tugma from '../components/Tugma.jsx'

export default function AloqaSahifa({ aloqa }) {
  const telefonHavola = aloqa.telefon ? `tel:${aloqa.telefon.replace(/\s/g, '')}` : ''

  return (
    <section className="pt-3 pb-18">
      <div className="mb-6">
        <h2 className="font-sarlavha text-[34px] leading-[1.2] text-brend-toq">Aloqa</h2>
        <p className="mt-2 text-base leading-relaxed text-matn-och">
          Savollar, o‘lcham tanlash va buyurtmalar bo‘yicha biz bilan istalgan vaqtda bog‘lanishingiz mumkin.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {aloqa.ishVaqti && (
          <div className="flex items-start gap-4 rounded-[20px] border border-chiziq bg-oq p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pushti-och text-brend-toq">
              <Clock size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-matn-och">Ish vaqti</p>
              <strong className="mt-1 block text-lg font-semibold text-brend-toq">{aloqa.ishVaqti}</strong>
              <p className="mt-1 text-sm text-matn-och">Dam olish kunlarisiz xizmat ko‘rsatamiz.</p>
            </div>
          </div>
        )}

        {aloqa.telefon && (
          <div className="flex items-start gap-4 rounded-[20px] border border-chiziq bg-oq p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pushti-och text-brend-toq">
              <Phone size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-matn-och">Telefon</p>
              <a
                className="mt-1 inline-flex min-h-11 items-center text-lg font-semibold break-all text-brend hover:underline"
                href={telefonHavola}
              >
                {aloqa.telefon}
              </a>
              <p className="text-sm text-matn-och">Qo‘ng‘iroq qilish uchun raqam ustiga bosing.</p>
            </div>
          </div>
        )}

        {aloqa.telegram && (
          <div className="flex items-start gap-4 rounded-[20px] border border-chiziq bg-oq p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pushti-och text-brend-toq">
              <Send size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-matn-och">Telegram</p>
              <a
                className="mt-1 inline-flex min-h-11 items-center text-lg font-semibold break-all text-brend hover:underline"
                href={aloqa.telegram}
                target="_blank"
                rel="noreferrer"
              >
                {aloqa.telegramNomi || 'Telegram orqali yozish'}
              </a>
              <p className="text-sm text-matn-och">Tezkor javob va buyurtmalar uchun Telegram sahifamiz.</p>
            </div>
          </div>
        )}

        {aloqa.manzil && (
          <div className="flex items-start gap-4 rounded-[20px] border border-chiziq bg-oq p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pushti-och text-brend-toq">
              <MapPin size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-matn-och">Manzil</p>
              <strong className="mt-1 block text-lg font-semibold text-brend-toq">{aloqa.manzil}</strong>
              <p className="mt-1 text-sm text-matn-och">Do‘konimiz Farg‘onada joylashgan.</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-chiziq bg-oq p-5 sm:p-6">
        <div className="min-w-0">
          <h3 className="font-sarlavha text-[22px] text-brend-toq">Yangi kolleksiyani ko‘ring</h3>
          <p className="mt-1 text-sm text-matn-och">Yoqqan mahsulotlarni tanlab, onlayn buyurtma bering.</p>
        </div>
        <Tugma to="/katalog">Katalogga o‘tish</Tugma>
      </div>
    </section>
  )
}
