import MainLayout from "../layout/MainLayout";
import Hero from "../sections/Hero";
import Services from "../sections/Services";
import Packages from "../sections/Packages";
import Gallery from "../sections/Gallery";
import Testimonials from "../sections/Testimonials";
import Faq from "../sections/Faq";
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