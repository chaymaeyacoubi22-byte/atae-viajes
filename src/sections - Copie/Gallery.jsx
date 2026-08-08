import { motion } from "framer-motion";
import g1 from "../assets/images/gallery1.jpg";
import g2 from "../assets/images/gallery2.jpeg";
import g3 from "../assets/images/gallery3.jpeg";
import g4 from "../assets/images/gallery4.jpeg";

const images = [g1, g2, g3, g4];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-[#F8F5EF]">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header avec animation */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <span className="uppercase tracking-[6px] text-[#D4AF37] font-semibold">
            Galerie
          </span>

          <h2 className="text-4xl font-bold text-[#6B0F1A] mt-4">
            Découvrez nos voyages
          </h2>

        </motion.div>

        {/* Grid avec animation stagger */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15 // kol sora tji 0.15s mora li 9blha
              }
            }
          }}
        >

          {images.map((img, index) => (
            <motion.div
              key={index}
              className="overflow-hidden rounded-2xl shadow-lg"
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={img}
                alt={`Voyage ${index + 1}`}
                className="h-80 w-full object-cover hover:scale-110 transition-transform duration-500" // tzadt transition-transform
              />
            </motion.div>
          ))}

        </motion.div>

      </div>

    </section>
  );
};

export default Gallery;