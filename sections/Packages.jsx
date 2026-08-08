import { motion } from "framer-motion";

const packages = [
  {
    title: "Voyage Omra",
    description:
      "Des programmes adaptés avec hôtels proches, transport et accompagnement complet.",
    icon: "🕋",
  },
  {
    title: "Voyage Hajj",
    description:
      "Une organisation professionnelle pour vivre votre Hajj en toute sérénité.",
    icon: "🌙",
  },
];

const Packages = () => {
  return (
    <section
      id="packages"
      className="py-20 bg-gradient-to-b from-[#F6ECDA] via-[#F1E1BF] to-[#EAD5A0]"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-[#6B0F1A] uppercase tracking-widest font-semibold text-sm">
            Nos services
          </span>

          <h2 className="font-serif text-4xl font-bold text-[#35050B] mt-4">
            Omra & Hajj avec confiance
          </h2>

          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-12 bg-[#D4AF37]" />
            <span className="h-2 w-2 rotate-45 bg-[#D4AF37]" />
            <span className="h-[2px] w-12 bg-[#D4AF37]" />
          </div>

          <p className="text-[#5C4636] mt-5">
            Nous vous accompagnons dans chaque étape de votre voyage sacré.
          </p>
        </motion.div>

        {/* Cards — moyennes, bordeaux/dhab */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.title}
              className="relative overflow-hidden rounded-2xl bg-[#4A0710] border border-[#D4AF37]/30 p-6 shadow-lg shadow-[#3A2317]/20 hover:-translate-y-1 transition-transform duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* accent line top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37] to-[#D4AF37]/0" />

              <div className="w-11 h-11 rounded-full bg-[#D4AF37] flex items-center justify-center text-lg">
                {pkg.icon}
              </div>

              <h3 className="font-serif text-xl font-bold text-[#E8D28A] mt-4">
                {pkg.title}
              </h3>

              <p className="mt-3 text-sm text-white/70 leading-relaxed">
                {pkg.description}
              </p>

              <button className="mt-5 bg-[#D4AF37] text-[#35050B] px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#E8D28A] transition-colors duration-300">
                Découvrir
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Packages;