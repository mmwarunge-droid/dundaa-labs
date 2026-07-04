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
    <div className="min-h-screen overflow-hidden bg-dundaa-bg text-dundaa-navy antialiased">
      <div className="pointer-events-none fixed inset-0 z-0 bg-brandMesh opacity-80" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-grid opacity-[0.16] [background-size:32px_32px]" />
      <Navbar />
      <main className="relative z-10">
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
