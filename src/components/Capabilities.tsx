import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Play, ShieldAlert, Cpu, Sun, Layers } from "lucide-react";

interface CapabilityCard {
  title: string;
  iconPath: string;
  tags: string[];
  desc: string;
  detailedNotes: string;
}

export default function Capabilities() {
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Simulation state for Card 1 (Environment Scenery)
  const [selectedEnv, setSelectedEnv] = useState("Icelandic basalt");
  const envMap: Record<string, { desc: string; gravity: string; radiation: string }> = {
    "Icelandic basalt": { desc: "Sub-polar rocky terrain with basalt ridges, rich in dust elements.", gravity: "1.0G", radiation: "0.1 rem" },
    "Jovian gas swirls": { desc: "Gaseous helium currents surrounding dense stormy cores.", gravity: "2.5G", radiation: "250 rem" },
    "Martian dune dust": { desc: "Oxidized iron desert with towering crimson dunes and dust devils.", gravity: "0.38G", radiation: "15 rem" },
    "Titan ice rifts": { desc: "Super-cooled hydrocarbon oceans and crystalline methane cliffs.", gravity: "0.14G", radiation: "1.2 rem" }
  };

  // Simulation state for Card 2 (Batch Production)
  const [transitCadence, setTransitCadence] = useState("Standard");
  const cadenceMap: Record<string, { ships: number; fuelLoad: string; throughput: string }> = {
    "Standard": { ships: 12, fuelLoad: "High-yield Deuterium", throughput: "1.4 Metric Megatons/Quarter" },
    "Express": { ships: 28, fuelLoad: "Overclocked Quantum Ion", throughput: "3.2 Metric Megatons/Quarter" },
    "Colony Support": { ships: 64, fuelLoad: "Helium-3 Nuclear Reactor", throughput: "8.6 Metric Megatons/Quarter" }
  };

  // Simulation state for Card 3 (Lighting & Shadows)
  const [solarAngle, setSolarAngle] = useState(45); // Degrees

  const cards: CapabilityCard[] = [
    {
      title: "AI Scenery",
      iconPath: "M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z",
      tags: ["Natural Context", "Photo Realism", "Infinite Settings", "Eco-Vibe"],
      desc: "AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.",
      detailedNotes: "Utilizes advanced orbital spectroscopy and spatial AI to perfectly map alien topologies and simulate authentic environmental conditions for deep space assets."
    },
    {
      title: "Batch Production",
      iconPath: "M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z",
      tags: ["Scale Fast", "Visual Consistency", "Time Saver", "Ready to Post"],
      desc: "Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.",
      detailedNotes: "Synchronizes propulsion engineering schedules to support simultaneous multiple starship liftoff operations at peak cosmic windows without orbital clogging."
    },
    {
      title: "Smart Lighting",
      iconPath: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z",
      tags: ["Ray Tracing", "Physical Shadows", "Studio Quality", "Sunlight Sync"],
      desc: "Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.",
      detailedNotes: "Simulates local stellar radiation of target suns to perform real-time optical correcting, ensuring full visibility on extreme atmospheres (Jupiter outer, Mars sunset)."
    }
  ];

  return (
    <section id="worlds" className="relative z-10 border-t border-white/10 select-none">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative min-h-screen bg-black/35 backdrop-blur-md flex flex-col pt-24 pb-20 px-4 sm:px-8 md:px-16 lg:px-20 w-full h-full"
      >
        {/* Visual Accent */}
        <div className="absolute top-0 right-10 w-96 h-96 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="mb-auto text-left">
        <p className="text-xs sm:text-sm font-body text-white/50 mb-4 uppercase tracking-widest">// Capabilities & Breakthroughs</p>
        <h2 className="font-heading italic text-white text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px] lowercase select-first-uppercase">
          Voyage Production<br/><span className="text-white">evolved</span>
        </h2>
      </div>

      {/* Capabilities 3-Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12 sm:mt-16">
        {cards.map((card, idx) => {
          const isExpanded = activeCardIndex === idx;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className={`liquid-glass card-radius p-6 min-h-[380px] flex flex-col justify-between hover:border-white/20 transition-all duration-300 relative group overflow-hidden ${
                isExpanded ? "ring-1 ring-white/30 bg-white/[0.07]" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                {/* Custom SVG Icon Container */}
                <div
                  onClick={() => setActiveCardIndex(isExpanded ? null : idx)}
                  className="w-12 h-12 liquid-glass rounded-xl flex items-center justify-center shrink-0 cursor-pointer hover:bg-white/20 transition-all active:scale-95"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white group-hover:scale-110 transition-transform">
                    <path d={card.iconPath} />
                  </svg>
                </div>

                {/* Tags Section */}
                <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
                  {card.tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                      className={`liquid-glass rounded-full px-2.5 py-1 text-[10px] font-body transition-all cursor-pointer whitespace-nowrap hover:bg-white/20 select-none ${
                        selectedTag === tag ? "bg-white text-black font-semibold hover:bg-white/90" : "text-white/80"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tag detail box */}
              <AnimatePresence>
                {selectedTag && card.tags.includes(selectedTag) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 p-3 bg-white/5 rounded-xl border border-white/10 text-left text-xs font-body font-light text-white/90"
                  >
                    <div className="flex items-center gap-1.5 font-semibold text-white mb-1">
                      <Sparkles className="w-3 h-3 text-indigo-300 animate-spin" style={{ animationDuration: '6s' }} />
                      <span>{selectedTag} Directive:</span>
                    </div>
                    {selectedTag === "Natural Context" && "Dynamically matches ambient terrain elements to starship hull reflectivity."}
                    {selectedTag === "Photo Realism" && "Sub-surface scattering creates scientifically true atmospheric refraction."}
                    {selectedTag === "Infinite Settings" && "Generates infinite spatial variants matching extreme temperatures."}
                    {selectedTag === "Eco-Vibe" && "Calculates minimal propulsion footprints to preserve target world surfaces."}
                    {selectedTag === "Scale Fast" && "Parallelizes launcher schedules for multi-craft launch coordination."}
                    {selectedTag === "Visual Consistency" && "Ensures flawless hull visual patterns across entire voyage classes."}
                    {selectedTag === "Time Saver" && "Shortens pre-flight route math simulations from 3 days to virtual milliseconds."}
                    {selectedTag === "Ready to Post" && "Packages pre-mission telemetry credentials for immediate regulatory filing."}
                    {selectedTag === "Ray Tracing" && "Computes real sunlight travel vectors relative to local solar orbit focal points."}
                    {selectedTag === "Physical Shadows" && "Calculates high-accuracy hard and soft shadows under lunar dust scenarios."}
                    {selectedTag === "Studio Quality" && "Diffuses glare and light flare artifacts matching optimal telescope clarity."}
                    {selectedTag === "Sunlight Sync" && "Coordinates solar cycle orbits to predict shadows of natural satelites dynamically."}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Title & Description & Simulation */}
              <div className="mt-8 text-left">
                <h3
                  onClick={() => setActiveCardIndex(isExpanded ? null : idx)}
                  className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1.5px] leading-none cursor-pointer flex items-center justify-between group-hover:text-white/90 transition-colors"
                >
                  <span>{card.title}</span>
                  <span className="text-xs font-body font-normal text-white/50 group-hover:text-white transition-colors">
                    {isExpanded ? "Hide Panel" : "View Panel"}
                  </span>
                </h3>
                <p className="mt-3 text-sm text-white/70 font-body font-light leading-relaxed max-w-[32ch]">
                  {card.desc}
                </p>

                {/* EXPANDED INTERACTIVE PANEL */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3 font-body"
                    >
                      <p className="text-xs text-white/50 leading-relaxed font-light italic">
                        {card.detailedNotes}
                      </p>

                      {/* Simulation Unit Card 1 (AI Topography) */}
                      {idx === 0 && (
                        <div className="p-3 bg-white/[0.04] border border-white/5 rounded-xl mt-1 text-left">
                          <label className="text-[10px] uppercase font-semibold text-white/40 tracking-wider">Topography Config</label>
                          <div className="grid grid-cols-2 gap-1.5 mt-2">
                            {Object.keys(envMap).map((env) => (
                              <button
                                key={env}
                                onClick={() => setSelectedEnv(env)}
                                className={`text-[10px] py-1 px-1.5 rounded-lg border transition-all truncate text-left cursor-pointer ${
                                  selectedEnv === env
                                    ? "bg-white text-black font-semibold border-white"
                                    : "bg-transparent text-white/70 border-white/10 hover:bg-white/15"
                                }`}
                              >
                                {env.split(" ")[0]}
                              </button>
                            ))}
                          </div>
                          <div className="mt-2 pt-2 border-t border-white/5 text-[10px]">
                            <p className="text-white/80 font-normal leading-tight">{envMap[selectedEnv].desc}</p>
                            <div className="flex gap-4 mt-1.5 text-white/50">
                              <span>Local Gravity: <strong className="text-white font-medium">{envMap[selectedEnv].gravity}</strong></span>
                              <span>Solar Rads: <strong className="text-white font-medium">{envMap[selectedEnv].radiation}</strong></span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Simulation Unit Card 2 (Batch Production Cadence) */}
                      {idx === 1 && (
                        <div className="p-3 bg-white/[0.04] border border-white/5 rounded-xl mt-1 text-left">
                          <label className="text-[10px] uppercase font-semibold text-white/40 tracking-wider">Flight Cadence Mode</label>
                          <div className="flex gap-1.5 mt-2">
                            {Object.keys(cadenceMap).map((cadence) => (
                              <button
                                key={cadence}
                                onClick={() => setTransitCadence(cadence)}
                                className={`text-[10px] flex-1 py-1 px-1.5 rounded-lg border transition-all cursor-pointer ${
                                  transitCadence === cadence
                                    ? "bg-white text-black font-semibold border-white"
                                    : "bg-transparent text-white/70 border-white/10 hover:bg-white/15"
                                }`}
                              >
                                {cadence}
                              </button>
                            ))}
                          </div>
                          <div className="mt-2 pt-2 border-t border-white/5 text-[10px] font-mono leading-tight">
                            <div className="flex justify-between text-white/50 mb-1">
                              <span>Fleet Capacity:</span>
                              <span className="text-white font-semibold">{cadenceMap[transitCadence].ships} Starships</span>
                            </div>
                            <div className="flex justify-between text-white/50 mb-1">
                              <span>Propulsion Feed:</span>
                              <span className="text-white font-semibold">{cadenceMap[transitCadence].fuelLoad}</span>
                            </div>
                            <div className="flex justify-between text-white/50">
                              <span>Estimated Payload:</span>
                              <span className="text-white font-semibold text-emerald-400">{cadenceMap[transitCadence].throughput}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Simulation Unit Card 3 (Lighting Angles) */}
                      {idx === 2 && (
                        <div className="p-3 bg-white/[0.04] border border-white/5 rounded-xl mt-1 text-left">
                          <div className="flex justify-between items-center">
                            <label className="text-[10px] uppercase font-semibold text-white/40 tracking-wider">Solar Zenith Angle</label>
                            <span className="text-xs font-semibold font-mono text-indigo-400">{solarAngle}°</span>
                          </div>
                          <input
                            type="range"
                            min="5"
                            max="90"
                            value={solarAngle}
                            onChange={(e) => setSolarAngle(Number(e.target.value))}
                            className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white mt-2.5"
                          />
                          <div className="mt-3 flex items-center justify-between text-[10px] text-white/50 pt-2 border-t border-white/5">
                            <span>Shadow Contrast:</span>
                            <span className="text-white font-semibold">
                              {solarAngle < 30 ? "High Refraction / Long Shadow" : solarAngle < 65 ? "Studiolight Balance / Normal" : "Extreme Zenith / Sharp"}
                            </span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Decorative side accent lines inside the cards */}
              <div className="absolute right-0 bottom-0 top-0 w-[2px] bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
            </motion.div>
          );
        })}
      </div>
      </motion.div>
    </section>
  );
}
