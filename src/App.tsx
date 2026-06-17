import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BoardingPass from "./components/BoardingPass";
import PilotRegistry from "./components/PilotRegistry";
import ScrollVideoBackground from "./components/ScrollVideoBackground";
import { VoyageState } from "./types";

export default function App() {
  const [isPassOpen, setIsPassOpen] = useState(false);
  const [isRegistryOpen, setIsRegistryOpen] = useState(false);

  // Load voyage credentials from local preservation slot
  const [savedVoyage, setSavedVoyage] = useState<VoyageState>(() => {
    const local = localStorage.getItem("claimed_voyage");
    if (local) {
      try {
        return JSON.parse(local);
      } catch {
        // Safe fallback
      }
    }
    return {
      destination: "Mars Prime",
      vessel: "Aeon-1 Heavy Carrier",
      propulsion: "Nuclear Fusion Drive",
      crewRole: "Mission Commander",
      passengerName: "",
      seed: "810427"
    };
  });

  const handleClaimSpot = () => {
    if (!savedVoyage.passengerName) {
      setIsRegistryOpen(true);
    } else {
      setIsPassOpen(true);
    }
  };

  const handleRegister = (voyage: VoyageState) => {
    setSavedVoyage(voyage);
    localStorage.setItem("claimed_voyage", JSON.stringify(voyage));
    setIsRegistryOpen(false);
    setIsPassOpen(true);
  };

  return (
    <div className="relative text-white selection:bg-white selection:text-black min-h-screen w-full overflow-x-hidden">
      {/* Scroll indicator overlay to let them know they can seek/scroll the universe */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 opacity-50 select-none pointer-events-none">
        <span className="text-[9px] uppercase font-mono tracking-widest text-white/60">
          Scroll to orbit and seek
        </span>
        <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1 h-2 bg-white rounded-full"
          />
        </div>
      </div>

      {/* Background Video aligned with Scroll-to-Seek and Mouse Parallax */}
      <ScrollVideoBackground src="https://files.catbox.moe/mv546s.mp4" />

      {/* Absolute Glass Navigation controls */}
      <Navbar onClaimSpot={handleClaimSpot} />

      {/* 1. HOME SECTION (Hero Backdrop with deep space particles) */}
      <section id="home" className="relative z-10 w-full min-h-screen">
        <Hero
          onStartVoyage={handleClaimSpot}
          onOpenBoardingPass={() => setIsPassOpen(true)}
        />
      </section>

      {/* 2. THREE-VANTAGE CARDS SECTION */}
      <section
        id="vantage-cards"
        className="relative z-10 w-full min-h-screen flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-24 select-none"
      >
        <div className="max-w-6xl mx-auto w-full">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-left"
            id="vantage-header-group"
          >
            <span id="vantage-subtitle" className="text-xs uppercase font-mono tracking-widest text-white/50 block mb-2 font-semibold">
              System Objectives
            </span>
            <h2 id="vantage-title" className="font-heading italic text-4xl sm:text-5xl text-white tracking-tight">
              Pre-Launch Parameters
            </h2>
          </motion.div>

          {/* Three cards layout */}
          <div id="cards-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {[
              {
                id: "card-orbital",
                tagline: "Phase 01 / Orbital Injection",
                headline: "Aero-Dynamic Glide",
                description: "Establish stable flight velocity vectors prior to outer-space slingshot insertion. Playhead controls remain active on coordinate seek.",
              },
              {
                id: "card-lunar",
                tagline: "Phase 02 / Gravitational Well",
                headline: "Lunar Acceleration",
                description: "Maximize vessel propulsion utilizing standard gravity swing patterns, completely eliminating combustible weight overheads.",
              },
              {
                id: "card-shielding",
                tagline: "Phase 03 / Planetary Reach",
                headline: "Friction Reducers",
                description: "Navigate atmospheric boundary layers safely using advanced energy dissipation shielding designed for extreme entry speeds.",
              },
            ].map((card, idx) => (
              <motion.div
                key={card.id}
                id={card.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className="liquid-glass card-radius p-8 flex flex-col justify-between hover:bg-white/[0.02] transition-all duration-500 hover:scale-[1.01]"
              >
                <div>
                  <span id={`${card.id}-tagline`} className="text-[10px] uppercase font-mono tracking-widest text-white/40 block mb-4 border-b border-white/5 pb-2">
                    {card.tagline}
                  </span>
                  <h3 id={`${card.id}-headline`} className="font-heading italic text-3xl sm:text-4xl text-white mb-3 tracking-tight">
                    {card.headline}
                  </h3>
                  <p id={`${card.id}-desc`} className="font-body text-xs sm:text-sm text-white/60 leading-relaxed font-light">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CENTERED SYMMETRICAL SECTION */}
      <section
        id="symmetrical-center"
        className="relative z-10 w-full min-h-screen flex items-center justify-center px-4 sm:px-8 select-none"
      >
        <motion.div
          id="center-content-group"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="max-w-2xl w-full text-center -translate-y-[50px] flex flex-col items-center gap-4"
        >
          <span id="center-tagline" className="text-xs sm:text-sm uppercase font-mono tracking-[0.25em] text-white/40 font-semibold block">
            Endless Orbit
          </span>
          <h2 id="center-headline" className="font-heading italic text-5xl sm:text-7xl text-white leading-tight tracking-tight">
            Venture Past Our Sky
          </h2>
          <p id="center-description" className="font-body text-sm sm:text-base text-white/70 max-w-lg leading-relaxed font-light">
            The path forward is defined by continuous momentum. Outbound Aerospace designs flight platforms that transform the vast void into an interconnected human ecosystem.
          </p>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="relative bg-black/60 backdrop-blur-md border-t border-white/10 pt-16 pb-12 px-4 text-center z-10 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-white/50 text-xs font-body font-light">
          <div className="flex items-center gap-3">
            <span className="font-heading italic text-2xl lowercase mt-1 text-white select-none">a</span>
            <span className="border-l border-white/10 pl-3">&copy; 2026 Outbound Aerospace Pioneers. Past our sky.</span>
          </div>
          <div className="flex gap-6 pointer-events-auto">
            <a href="#" className="hover:text-white transition-colors">Star-Gate Terms</a>
            <a href="#" className="hover:text-white transition-colors">Transit Codex</a>
            <a href="#" className="hover:text-white transition-colors">Coordinates API</a>
          </div>
        </div>
      </footer>

      {/* PILOT REGISTRY FORM MODAL */}
      <AnimatePresence>
        {isRegistryOpen && (
          <PilotRegistry
            currentVoyage={savedVoyage}
            onClose={() => setIsRegistryOpen(false)}
            onRegister={handleRegister}
          />
        )}
      </AnimatePresence>

      {/* BOARDING PASS MODAL SLIDEOUT */}
      <AnimatePresence>
        {isPassOpen && (
          <BoardingPass
            voyage={savedVoyage}
            onClose={() => setIsPassOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
