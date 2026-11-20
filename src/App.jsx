import { useState } from "react";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Reviews from "./components/Reviews.jsx";
import Services from "./components/Services.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";

function App() {
  const [inquiry, setInquiry] = useState(null);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <Services onInquire={(service) => setInquiry({ id: service.id })} />
        <About />
        <WhyChooseUs />
        <Reviews />
        <Contact inquiry={inquiry} />
      </main>
      <Footer />
    </>
  );
}

export default App;
