// -----------------------------
// src/App.jsx
// -----------------------------
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import MyServices from './components/Services.jsx';
import Documents from './components/Documents.jsx';

import HowItWorks from './components/HowItWorks.jsx';
import About from './components/About.jsx';
import Pricing from './components/Pricing.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import Passion from './components/Passion.jsx';
import Footer from './components/Footer.jsx';
import WhoIHelp from './components/WhoIHelp.jsx';
import WhoIHelpTwo from './components/WhoIHelpTwo.jsx';
import FAQ from "./components/FAQ.jsx";
import StackedSite from "./components/StackSite.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        {/* <WhoIHelpTwo /> */}
        <Contact />
        <Passion />
        {/* <WhoIHelp /> */}
        <MyServices />
        <Documents />

        {/* <HowItWorks /> */}
        {/* <About /> */}
        {/* <Pricing /> */}
        <Testimonials />
        <FAQ />
        {/* <StackedSite /> */}
      </main>
      <Footer />
    </>
  );
}