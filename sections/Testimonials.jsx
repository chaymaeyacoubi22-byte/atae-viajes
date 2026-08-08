const testimonials = [
  {
    name: "Client Omra",
    text: "Une excellente organisation et un accompagnement très professionnel. Nous avons vécu notre Omra dans une grande sérénité.",
  },
  {
    name: "Client Hajj",
    text: "Une équipe attentive, disponible et très professionnelle. Tout était bien organisé du début à la fin.",
  },
  {
    name: "Client Omra",
    text: "Une très belle expérience. L'accompagnement et la qualité du service nous ont vraiment rassurés.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4E5CE] via-[#EBD4B2] to-[#F7EBD8] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#6B0F1A]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-[5px] text-[#6B0F1A] md:text-base">
            Témoignages
          </span>

          <h2 className="mt-4 font-serif text-4xl font-bold text-[#4A0710] md:text-5xl">
            Ce que disent nos clients
          </h2>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#D4AF37]" />
            <span className="h-2 w-2 rotate-45 bg-[#D4AF37]" />
            <span className="h-px w-14 bg-[#D4AF37]" />
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#5C4636]">
            La satisfaction de nos voyageurs est au cœur de notre engagement.
          </p>

        </div>

        <div className="grid gap-7 md:grid-cols-3">

          {testimonials.map((testimonial, index) => (
            <article
              key={index}
              className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#FFFDF8] p-7 shadow-lg shadow-[#4A0710]/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl md:p-8"
            >

              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#6B0F1A] via-[#D4AF37] to-[#6B0F1A]" />

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#F4E5CE] text-[#6B0F1A]">
                  “
                </div>

                <div className="text-sm tracking-[3px] text-[#D4AF37]">
                  ★★★★★
                </div>

              </div>

              <p className="mt-6 text-sm leading-7 text-[#5C4636] md:text-base">
                “{testimonial.text}”
              </p>

              <div className="mt-7 border-t border-[#6B0F1A]/10 pt-5">

                <p className="font-bold text-[#6B0F1A]">
                  {testimonial.name}
                </p>

                <p className="mt-1 text-xs text-[#8A7564]">
                  Voyageur Atae Viajes
                </p>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;