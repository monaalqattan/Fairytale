import Navbar from "./components/landing/NavBar";
import Hero from "./components/landing/Hero";
import ScentPyramid from "./components/landing/ScentPyramid";
import Products from "./components/landing/Products";
import About from "./components/landing/About";
import Testimonials from "./components/landing/Testimonials";
import Newsletter from "./components/landing/Newsletter";
import Footer from "./components/landing/Footer";

/**
 * Ember & Moss — candle shop landing page
 * Built with Tailwind CSS. Add the palette + fonts to your tailwind.config.js
 * (or @theme block for Tailwind v4) — see README.md in this folder.
 *
 *   ink    #081D16  — near-black forest green, dark surfaces + primary text
 *   cream  #E9D1C3  — warm parchment, light surfaces + text-on-dark
 *   ember  #ED9466  — flame accent, CTAs + highlights
 *   sage   #455D55  — muted moss, secondary text + borders
 */
export default function App() {
  return (
    <div className="bg-ink">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400&family=Karla:wght@400;700&display=swap');
      `}</style>
      <Navbar />
      <Hero />
      <ScentPyramid />
      <Products />
      <About />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}