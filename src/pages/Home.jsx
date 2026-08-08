import MainLayout from "../layout/MainLayout.jsx";
import Hero from "../sections/Hero.jsx";
import Services from "../sections/Services.jsx";
import Packages from "../sections/Packages.jsx";
import Gallery from "../sections/Gallery.jsx";
import Testimonials from "../sections/Testimonials.jsx";
import Faq from "../sections/Faq.jsx";
import About from "../sections/About.jsx";
import ContactForm from "../components/ContactForm.jsx";

const Home = () => {
  return (
    <MainLayout>
      <Hero />
      <Services />
      <Packages />
      <Gallery />
      <Testimonials />
      <Faq />
      <About />
      <ContactForm />
    </MainLayout>
  );
};

export default Home;