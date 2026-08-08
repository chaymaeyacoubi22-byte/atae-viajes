import { useState } from "react";
import logo from "../../assets/images/logo.png";
import Container from "../ui/Container";
import Button from "../ui/Button";

const navItems = [
  { label: "Accueil", href: "#" },
  { label: "Omra", href: "#services" },
  { label: "Hajj", href: "#packages" },
  { label: "À propos", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#D4AF37]/30 bg-gradient-to-r from-[#35050B] via-[#6B0F1A] to-[#35050B] shadow-xl">
      <Container>
        <nav className="flex h-20 items-center justify-between">

          {/* Logo */}
          <a
            href="#"
            onClick={closeMenu}
            aria-label="Atae Viajes - Accueil"
            className="shrink-0"
          >
            <img
              src={logo}
              alt="Atae Viajes"
              className="h-14 w-auto object-contain"
            />
          </a>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="relative font-medium text-white transition-all duration-300 hover:text-[#E8D28A] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <a href="#contact">
              <Button>
                Réserver
              </Button>
            </a>
          </div>

          {/* Mobile Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#35050B] text-2xl text-white transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] lg:hidden"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? "×" : "☰"}
          </button>

        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute left-0 top-20 w-full border-t border-[#D4AF37]/20 bg-gradient-to-b from-[#6B0F1A] to-[#35050B] shadow-2xl lg:hidden">
            <ul className="flex flex-col px-6 py-6">

              {navItems.map((item) => (
                <li
                  key={item.label}
                  className="border-b border-white/10"
                >
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block py-4 font-medium text-white transition-colors duration-300 hover:text-[#E8D28A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}

              <li className="pt-6">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="block"
                >
                  <Button>
                    Réserver
                  </Button>
                </a>
              </li>

            </ul>
          </div>
        )}

      </Container>
    </header>
  );
};

export default Navbar;