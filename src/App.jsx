import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import TheBar from "./components/TheBar";
import WineBar from "./components/WineBar";
import About from "./components/About";
import Details from "./components/Details";
import Events from "./components/Events";
import GiftCard from "./components/GiftCard";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  /* Fade-in on scroll — IntersectionObserver */
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="fade-in">
          <Menu />
        </div>
        <div className="fade-in">
          <TheBar />
        </div>
        <div className="fade-in">
          <WineBar />
        </div>
        <div className="fade-in">
          <About />
        </div>
        <div className="fade-in">
          <Details />
        </div>
        <div className="fade-in">
          <Events />
        </div>
        <div className="fade-in">
          <GiftCard />
        </div>
        <div className="fade-in">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
