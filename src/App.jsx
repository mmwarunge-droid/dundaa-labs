import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Impact from "./components/Impact.jsx";
import CaseStudies from "./components/CaseStudies.jsx";
import Packages from "./components/Packages.jsx";
import AddOns from "./components/AddOns.jsx";
import Contact from "./components/Contact.jsx";
import WhatsAppCTA from "./components/WhatsAppCTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen text-white bg-dundaa-black">
      <div className="pointer-events-none fixed inset-0 opacity-60 bg-[length:22px_22px] bg-grid" />

      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Impact />
        <CaseStudies />
        <Packages />
        <AddOns />
        <Contact />
      </main>

      <WhatsAppCTA />
      <Footer />
    </div>
  );
}