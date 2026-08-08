import logo from "../assets/images/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#4A0A12] text-white">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Logo & description */}
          <div>

            <img
              src={logo}
              alt="Atae Viajes"
              className="h-16 object-contain mb-6"
            />

            <p className="text-gray-300 leading-7 max-w-sm">
              Votre partenaire pour organiser votre voyage spirituel
              avec sérénité, confort et accompagnement.
            </p>

          </div>


          {/* Navigation */}
          <div>

            <h3 className="text-[#D4AF37] font-semibold text-lg mb-6">
              Navigation
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>
                <a href="#" className="hover:text-[#D4AF37] duration-300">
                  Accueil
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-[#D4AF37] duration-300">
                  Services
                </a>
              </li>

              <li>
                <a href="#packages" className="hover:text-[#D4AF37] duration-300">
                  Nos forfaits
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-[#D4AF37] duration-300">
                  Contact
                </a>
              </li>

            </ul>

          </div>


          {/* Contact */}
          <div>

            <h3 className="text-[#D4AF37] font-semibold text-lg mb-6">
              Contact
            </h3>

            <div className="space-y-4 text-gray-300">

              <a
                href="tel:0700770011"
                className="block hover:text-[#D4AF37] duration-300"
              >
                0700770011
              </a>

              <a
                href="mailto:info@ataeviajes.com"
                className="block hover:text-[#D4AF37] duration-300"
              >
                info@ataeviajes.com
              </a>

            </div>

          </div>

        </div>


        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center">

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Atae Viajes. Tous droits réservés.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;