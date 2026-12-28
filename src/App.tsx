import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Nav } from "./sections/Nav";
import { Process } from "./sections/Process";
import { Reviews } from "./sections/Reviews";
import { Services } from "./sections/Services";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <About />
        <Process />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
