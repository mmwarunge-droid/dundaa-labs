import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Impact from "./components/Impact.jsx";
import CaseStudies from "./components/CaseStudies.jsx";
import Packages from "./components/Packages.jsx";
import Audience from "./components/Audience.jsx";
import Process from "./components/Process.jsx";
import Engineering from "./components/Engineering.jsx";
import Contact from "./components/Contact.jsx";
import WhatsAppCTA from "./components/WhatsAppCTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="site-root">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Impact />
        <Audience />
        <Process />
        <CaseStudies />
        <Engineering />
        <Packages />
        <Contact />
      </main>
      <WhatsAppCTA />
      <Footer />
    </div>
  );
}
