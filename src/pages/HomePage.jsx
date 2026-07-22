import NavBar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import Servers from "../components/Servers";
import Story from "../components/Story";
import Installation from "../components/Installation";
import Faq from "../components/Faq";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const HomePage = () => (
  <main className="relative min-h-screen w-screen overflow-x-hidden">
    <NavBar />
    <Hero />
    <About />
    <Features />
    <Pricing />
    <Servers />
    <Story />
    <Installation />
    <Faq />
    <Contact />
    <Footer />
  </main>
);

export default HomePage;
