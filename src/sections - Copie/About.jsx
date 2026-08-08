const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8EBD8] via-[#EBD5B8] to-[#F8EBD8] py-24 md:py-32"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#6B0F1A]/5 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* HEADER */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-[5px] text-[#6B0F1A] md:text-base">
            À propos de nous
          </span>

          <h2 className="mt-4 font-serif text-4xl font-bold text-[#4A0710] md:text-5xl lg:text-6xl">
            Atae Viajes
          </h2>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#D4AF37]" />
            <span className="h-2 w-2 rotate-45 bg-[#D4AF37]" />
            <span className="h-px w-14 bg-[#D4AF37]" />
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#5C4636] md:text-lg">
            Votre partenaire pour organiser votre Omra et votre Hajj
            avec sérieux, confort et accompagnement à chaque étape.
          </p>

        </div>


        {/* MAIN CONTENT */}
        <div className="grid gap-8 lg:grid-cols-2">

          {/* NOTRE MISSION */}
          <div className="rounded-3xl border border-[#D4AF37]/40 bg-[#FFFDF8] p-8 shadow-lg shadow-[#4A0710]/10 md:p-10">

            <div className="mb-7 flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#F4E5CE] text-xl text-[#6B0F1A]">
                ✦
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[3px] text-[#8F7017]">
                  Notre mission
                </p>

                <h3 className="mt-1 font-serif text-2xl font-bold text-[#4A0710]">
                  Un voyage en toute sérénité
                </h3>
              </div>

            </div>


            <p className="leading-8 text-[#5C4636]">
              Chez{" "}
              <strong className="text-[#6B0F1A]">
                Atae Viajes
              </strong>
              , nous plaçons l'expérience du pèlerin au cœur de notre
              organisation.
            </p>

            <p className="mt-5 leading-8 text-[#5C4636]">
              Nous proposons des solutions adaptées pour l'Omra et le Hajj,
              avec une attention particulière portée à l'hébergement,
              au transport, à l'organisation et à l'accompagnement.
            </p>


            {/* VALUES */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

              <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#F8EBD8]/60 p-5 text-center">
                <p className="text-2xl font-bold text-[#6B0F1A]">
                  100%
                </p>

                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#7B6654]">
                  Engagement
                </p>
              </div>


              <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#F8EBD8]/60 p-5 text-center">
                <p className="text-2xl font-bold text-[#6B0F1A]">
                  24/7
                </p>

                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#7B6654]">
                  Assistance
                </p>
              </div>


              <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#F8EBD8]/60 p-5 text-center">
                <p className="text-2xl font-bold text-[#6B0F1A]">
                  Omra
                </p>

                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#7B6654]">
                  Hajj
                </p>
              </div>

            </div>

          </div>


          {/* INFORMATIONS */}
          <div className="rounded-3xl border border-[#D4AF37]/40 bg-[#FFFDF8] p-8 shadow-lg shadow-[#4A0710]/10 md:p-10">

            <p className="text-xs font-bold uppercase tracking-[4px] text-[#8F7017]">
              Informations
            </p>

            <h3 className="mt-3 font-serif text-3xl font-bold text-[#4A0710]">
              Une agence à votre écoute
            </h3>

            <p className="mt-4 leading-7 text-[#6B5A4A]">
              Notre équipe reste à votre disposition pour répondre à vos
              questions et vous accompagner dans la préparation de votre
              voyage sacré.
            </p>


            {/* CONTACT INFO */}
            <div className="mt-8 space-y-4">

              {/* PHONE */}
              <a
                href="tel:+212700770011"
                className="group flex items-center gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#F8EBD8]/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/70 hover:bg-[#F4E5CE]"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6B0F1A] text-lg text-[#F4D98B] transition-transform duration-300 group-hover:scale-105">
                  ☎
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#8F7017]">
                    Téléphone
                  </p>

                  <p className="mt-1 font-semibold text-[#4A0710]">
                    +212 700770011
                  </p>
                </div>

              </a>


              {/* EMAIL */}
              <a
                href="mailto:info@ataeviajes.com"
                className="group flex items-center gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#F8EBD8]/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/70 hover:bg-[#F4E5CE]"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6B0F1A] text-lg font-bold text-[#F4D98B] transition-transform duration-300 group-hover:scale-105">
                  @
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#8F7017]">
                    Email
                  </p>

                  <p className="mt-1 font-semibold text-[#4A0710]">
                    info@ataeviajes.com
                  </p>
                </div>

              </a>


              {/* ADDRESS */}
              <div className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#F8EBD8]/50 p-5">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6B0F1A] text-lg text-[#F4D98B]">
                  📍
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#8F7017]">
                    Adresse
                  </p>

                  <p className="mt-1 font-semibold text-[#4A0710]">
                    Tanger, Maroc
                  </p>
                </div>

              </div>

            </div>


            {/* CTA */}
            <a
              href="#contact"
              className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-[#6B0F1A] px-6 py-3.5 font-bold text-[#F4D98B] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#4A0710] hover:shadow-lg"
            >
              Contactez-nous
              <span className="ml-2">
                →
              </span>
            </a>

          </div>

        </div>


        {/* BOTTOM MESSAGE */}
        <div className="mt-10 rounded-3xl border border-[#D4AF37]/40 bg-[#FFFDF8] px-6 py-8 text-center shadow-md md:px-10">

          <div className="mx-auto flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#D4AF37]" />
            <span className="h-2 w-2 rotate-45 bg-[#D4AF37]" />
            <span className="h-px w-10 bg-[#D4AF37]" />
          </div>

          <p className="mt-5 font-serif text-xl font-bold text-[#4A0710] md:text-2xl">
            Votre voyage sacré mérite une organisation à la hauteur.
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#6B5A4A] md:text-base">
            Atae Viajes vous accompagne avec sérieux, proximité et attention
            pour vous permettre de voyager en toute sérénité.
          </p>

        </div>

      </div>
    </section>
  );
};

export default About;