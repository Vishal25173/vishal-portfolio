import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import Intro from "./sections/Intro";
import Work from "./sections/Work";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

function App() {
  return (
    <main>
      <Navbar />

      <Hero />

      <Intro />

      <Work />

      <Skills />

      <Contact />
    </main>
  );
}

export default App;