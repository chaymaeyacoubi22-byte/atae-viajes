import heroImage from "../assets/images/hero.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-20 overflow-hidden">

      {/* Background */}
      <img
        src={heroImage}
        alt="La Kaaba à La Mecque"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#35050B]/90 via-[#4A0710]/55 to-black/30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(212,175,55,0.12),transparent_45%)]" />
      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12">

          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }} // <-- tssa7a7t hna
            transition={{ duration: 0.8, ease: "easeOut" }}
          >

            <span className="inline-block text-[#D4AF37] uppercase tracking-[3px] sm:tracking-[6px] text-sm sm:text-base font-semibold">
              ATAE VIAJES
            </span>

            <h1 className="mt-5 sm:mt-6 text-white text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
              Votre voyage sacré
              <br />
              commence ici.
            </h1>

            <p className="mt-5 sm:mt-6 text-gray-200 max-w-xl text-base sm:text-lg leading-7 sm:leading-8">
              Organisez votre Omra et Hajj avec une équipe expérimentée,
              des hôtels sélectionnés et un accompagnement complet.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8 sm:mt-10">

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className="inline-flex items-center justify-center bg-[#D4AF37] text-black px-8 py-4 rounded-lg font-semibold hover:scale-105 transition-transform duration-300"
              >
                Réserver
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center border border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-black transition-colors duration-300"
              >
                Découvrir
              </a>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;