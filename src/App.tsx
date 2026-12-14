import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Toolkit from "./components/Toolkit";
import Certifications from "./components/Certifications";
import Recommendations from "./components/Recommendations";
import Career from "./components/Career";
import Contact from "./components/Contact";
import { profile } from "./data/profile";
import { useMotion } from "./hooks/useMotion";

export default function App() {
  useMotion();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Toolkit />
        <Certifications />
        <Recommendations />
        <Career />
        <Contact />
      </main>
      <footer>
        <div className="wrap">{profile.fullName} · Front end and full stack engineer</div>
      </footer>
    </>
  );
}
