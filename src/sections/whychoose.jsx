const WhyChoose = () => {

  const reasons = [
    {
      title: "Expérience",
      text: "Une équipe spécialisée dans l'organisation des voyages Omra et Hajj."
    },
    {
      title: "Accompagnement complet",
      text: "Nous vous accompagnons avant, pendant et après votre voyage."
    },
    {
      title: "Qualité garantie",
      text: "Des hôtels sélectionnés et des services adaptés à vos besoins."
    }
  ];

  return (
    <section className="py-20 bg-[#F8F5EF]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="text-[#D4AF37] uppercase tracking-[5px] font-semibold">
            Pourquoi nous choisir
          </span>

          <h2 className="mt-4 text-4xl font-bold text-[#6B0F1A]">
            Un accompagnement de confiance
          </h2>

        </div>


        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {reasons.map((item,index)=>(
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:-translate-y-2 duration-300"
            >

              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#6B0F1A] text-[#D4AF37] text-2xl font-bold">
                {index + 1}
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#6B0F1A]">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {item.text}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyChoose;