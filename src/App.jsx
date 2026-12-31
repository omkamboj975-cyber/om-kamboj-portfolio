import { useCallback, useState } from "react";
import { shouldPlayPreloader } from "./lib/preloader";
import { marqueeItems } from "./data/site";
import { SmoothScrollProvider } from "./context/SmoothScrollProvider";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Statement from "./sections/Statement";
import Services from "./sections/Services";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Journey from "./sections/Journey";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Preloader from "./components/ui/Preloader";
import ScrollProgress from "./components/ui/ScrollProgress";
import Marquee from "./components/ui/Marquee";

function Portfolio() {
  const [intro, setIntro] = useState(() =>
    shouldPlayPreloader() ? "playing" : "ready",
  );

  const handleReveal = useCallback(() => {
    setIntro((phase) => (phase === "playing" ? "revealing" : phase));
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntro("done");
  }, []);

  const showPreloader = intro === "playing" || intro === "revealing";

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <ScrollProgress />
      <Navbar />

      {showPreloader ? (
        <Preloader onReveal={handleReveal} onComplete={handleIntroComplete} />
      ) : null}

      {/* Keep the page beneath the intro out of the tab order until it lifts. */}
      <div inert={showPreloader ? true : undefined}>
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero ready={intro !== "playing"} />

          <div className="relative border-y border-ink/12 py-4 md:py-5">
            <Marquee
              items={marqueeItems}
              ariaLabel="What I work with"
              separator="—"
              itemClassName="font-serif text-[clamp(1.15rem,1.9vw,1.6rem)] leading-none italic tracking-[-0.01em] text-ink/80"
            />
          </div>

          <About />
          <Statement />
          <Services />
          <Skills />
          <Work />
          <Journey />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}

const App = () => {
  return (
    <SmoothScrollProvider>
      <Portfolio />
    </SmoothScrollProvider>
  );
};

export default App;
