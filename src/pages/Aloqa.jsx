export default function Aloqa() {
  return (
    <section className="my-8">
      <h1 className="mb-4 text-2xl font-bold">Aloqa</h1>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="rounded-blok border border-chegara bg-yuza p-5 shadow-yumshoq sm:p-6">
          <h2 className="mb-4 text-lg font-bold">Biz bilan bog'laning</h2>

          <div className="grid gap-4 text-sm">
            <div>
              <p className="font-semibold text-xira">Ish vaqti</p>
              <p className="mt-1 text-matn">Dushanba - Shanba: 09:00 - 20:00</p>
              <p className="text-matn">Yakshanba: dam olish kuni</p>
            </div>

            <div>
              <p className="font-semibold text-xira">Telefon</p>
              <a
                href="tel:+998901234567"
                className="mt-1 inline-flex min-h-11 items-center font-semibold text-brend hover:underline"
              >
                +998 90 123 45 67
              </a>
            </div>

            <div>
              <p className="font-semibold text-xira">Telegram</p>
              <a
                href="https://t.me/techmarket_uz"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 items-center font-semibold text-brend hover:underline"
              >
                @techmarket_uz
              </a>
            </div>

            <div>
              <p className="font-semibold text-xira">Manzil</p>
              <p className="mt-1 text-matn">Toshkent, O'zbekiston</p>
            </div>
          </div>
        </div>

        <div className="rounded-blok border border-chegara bg-yuza p-5 shadow-yumshoq sm:p-6">
          <h2 className="mb-3 text-lg font-bold">Qisqa ma'lumot</h2>
          <p className="text-sm leading-6 text-xira">
            TechMarket — zamonaviy gadjetlar va aksessuarlar do'koni. Buyurtmalarni
            sayt orqali 24/7 qabul qilamiz. Savollaringiz bo'lsa, telefon yoki Telegram
            orqali murojaat qiling — mamnuniyat bilan yordam beramiz.
          </p>
          <div className="mt-5 rounded-karta bg-fon p-4">
            <p className="text-sm font-semibold text-matn">Onlayn buyurtma</p>
            <p className="mt-1 text-sm text-xira">Har kuni, 24/7 qabul qilinadi.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
