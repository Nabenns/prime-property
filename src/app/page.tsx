import Image from 'next/image'

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero — placeholder M2 implementation */}
      <section className="bg-brand-black flex min-h-[80vh] items-center px-6 py-24 text-white sm:px-8 lg:px-16">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-12 flex items-center gap-4">
            <Image
              src="/logo.webp"
              alt="Prime Property"
              width={180}
              height={60}
              priority
              className="h-12 w-auto"
            />
          </div>

          <p className="text-brand-gold mb-4 text-sm font-medium tracking-[0.2em] uppercase">
            Prime Property Medan
          </p>
          <h1 className="mb-6 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            Properti pilihan dengan data
            <br />
            yang langsung siap dipakai.
          </h1>
          <p className="text-brand-gold-light/80 mb-10 max-w-2xl text-lg">
            Kurasi ruko & villa premium di kawasan strategis Medan. Transparan, ringkas, dan dapat
            ditindaklanjuti.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#properti-unggulan"
              className="bg-brand-gold text-brand-black hover:bg-brand-gold-light inline-flex items-center justify-center rounded-md px-6 py-3 font-semibold transition-colors"
            >
              Lihat Properti
            </a>
            <a
              href="/kontak"
              className="hover:bg-brand-gold/10 hover:text-brand-gold border-brand-gold/40 text-brand-gold inline-flex items-center justify-center rounded-md border px-6 py-3 font-semibold transition-colors"
            >
              Hubungi Kami
            </a>
          </div>

          <p className="mt-16 text-xs text-white/40">
            Project scaffold complete · M1 in progress · build target: 15 Juni 2026
          </p>
        </div>
      </section>
    </main>
  )
}
