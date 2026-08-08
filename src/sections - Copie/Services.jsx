const services = [
  {
    number: "01",
    title: "Voyage Omra",
    description:
      "Des programmes soigneusement organisés avec hébergement, transport et accompagnement pour vous permettre de vivre votre Omra en toute sérénité.",
  },
  {
    number: "02",
    title: "Voyage Hajj",
    description:
      "Une organisation professionnelle et un accompagnement attentif pour vous permettre de vivre votre Hajj dans les meilleures conditions.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4E5CE] via-[#EBD4B2] to-[#F4E5CE] py-24 md:py-32"
    >
      {/* Décoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[#6B0F1A]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-[5px] text-[#6B0F1A] md:text-base">
            Nos services
          </span>

          <h2 className="mt-4 font-serif text-4xl font-bold text-[#4A0710] md:text-5xl lg:text-6xl">
            Omra & Hajj avec confiance
          </h2>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#D4AF37]" />
            <span className="h-2 w-2 rotate-45 bg-[#D4AF37]" />
            <span className="h-px w-14 bg-[#D4AF37]" />
          </div>

          <p className="mt-6 text-base leading-8 text-[#5C4636] md:text-lg">
            Nous vous accompagnons à chaque étape de votre voyage sacré,
            avec sérieux, confort et attention.
          </p>
        </div>

        {/* Cards */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-7 md:grid-cols-2">

          {services.map((service) => (
            <article
              key={service.number}
              className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#FFFDF8] p-8 shadow-lg shadow-[#4A0710]/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl md:p-10"
            >

              {/* Gold top line */}
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#6B0F1A] via-[#D4AF37] to-[#6B0F1A]" />

              <div className="flex items-start justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#F4E5CE] text-[#6B0F1A]">
                  ✦
                </div>

                <span className="font-serif text-4xl font-bold text-[#6B0F1A]/15">
                  {service.number}
                </span>

              </div>

              <h3 className="mt-7 font-serif text-2xl font-bold text-[#6B0F1A] md:text-3xl">
                {service.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#5C4636] md:text-base">
                {service.description}
              </p>

              <a
                href="#packages"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#6B0F1A] px-6 py-3 text-sm font-bold text-[#F4D98B] transition-all duration-300 hover:bg-[#4A0710] hover:shadow-lg"
              >
                Découvrir
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Services;