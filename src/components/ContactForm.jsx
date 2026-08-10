const Contactform = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#F7EBD8] via-[#EBD4B2] to-[#F4E5CE] py-24 md:py-32"
    >
      {/* Décorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#6B0F1A]/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-[5px] text-[#6B0F1A]">
            Contact
          </span>

          <h2 className="mt-4 font-serif text-4xl font-bold text-[#4A0710] md:text-5xl lg:text-6xl">
            Préparons votre voyage
          </h2>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#D4AF37]" />
            <span className="h-2 w-2 rotate-45 bg-[#D4AF37]" />
            <span className="h-px w-14 bg-[#D4AF37]" />
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#5C4636]">
            Notre équipe est à votre écoute pour vous renseigner sur nos
            programmes Omra et Hajj.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Informations */}
          <div className="rounded-3xl border border-[#D4AF37]/35 bg-[#FFFDF8] p-8 shadow-xl shadow-[#4A0710]/10 md:p-10">

            <span className="text-xs font-bold uppercase tracking-[4px] text-[#8F7017]">
              Atae Viajes
            </span>

            <h3 className="mt-3 font-serif text-3xl font-bold text-[#6B0F1A]">
              Parlons de votre projet
            </h3>

            <p className="mt-4 leading-7 text-[#6B5A4A]">
              Contactez-nous directement pour obtenir plus d'informations
              sur nos voyages et nos services.
            </p>

            <div className="mt-8 space-y-4">

              <a
                href="tel:+212700770011"
                className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#F8F0E3] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#6B0F1A]/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6B0F1A] text-[#F4D98B]">
                  ☎
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8F7017]">
                    Téléphone
                  </p>

                  <p className="mt-1 font-semibold text-[#4A0710]">
                    +212 700770011
                  </p>
                </div>
              </a>

              <a
                href="mailto:info@ataeviajes.com"
                className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#F8F0E3] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#6B0F1A]/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6B0F1A] text-[#F4D98B]">
                  @
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8F7017]">
                    Email
                  </p>

                  <p className="mt-1 font-semibold text-[#4A0710]">
                    info@ataeviajes.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#F8F0E3] p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6B0F1A] text-[#F4D98B]">
                  📍
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8F7017]">
                    Lieu
                  </p>

                  <p className="mt-1 font-semibold text-[#4A0710]">
                    Tanger, Maroc
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Formulaire */}
          <div className="rounded-3xl border border-[#D4AF37]/35 bg-[#FFFDF8] p-8 shadow-xl shadow-[#4A0710]/10 md:p-10">

            <h3 className="font-serif text-3xl font-bold text-[#6B0F1A]">
              Envoyez-nous un message
            </h3>

            <form className="mt-7 space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4A0710]">
                  Nom complet
                </label>

                <input
                  type="text"
                  placeholder="Votre nom"
                  className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#F8F0E3] px-4 py-3 text-[#4A0710] outline-none transition focus:border-[#6B0F1A]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4A0710]">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#F8F0E3] px-4 py-3 text-[#4A0710] outline-none transition focus:border-[#6B0F1A]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#4A0710]">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Comment pouvons-nous vous aider ?"
                  className="w-full resize-none rounded-xl border border-[#D4AF37]/30 bg-[#F8F0E3] px-4 py-3 text-[#4A0710] outline-none transition focus:border-[#6B0F1A]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#6B0F1A] px-6 py-3.5 font-bold text-[#F4D98B] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4A0710] hover:shadow-lg"
              >
                Envoyer le message →
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contactform;