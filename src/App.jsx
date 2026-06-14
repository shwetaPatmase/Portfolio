import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import CursorGlow from "./components/CursorGlow";
import BackToTop from "./components/BackToTop";

function App() {
  return (
    <div className="bg-slate-950 text-white overflow-x-hidden relative">

      {/* Aurora Background */}

      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div
          className="
      blob
      absolute
      top-0
      left-0
      w-[500px]
      h-[500px]
      bg-blue-500/20
      rounded-full
      blur-[150px]
    "
        />

        <div
          className="
      blob
      absolute
      bottom-0
      right-0
      w-[500px]
      h-[500px]
      bg-purple-500/20
      rounded-full
      blur-[150px]
    "
        />

        <div
          className="
      blob
      absolute
      top-1/2
      left-1/2
      w-[400px]
      h-[400px]
      bg-pink-500/10
      rounded-full
      blur-[150px]
    "
        />

      </div>
      <CursorGlow />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />

      <BackToTop />

    </div>
  );
}

export default App;