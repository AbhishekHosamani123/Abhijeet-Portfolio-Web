import { useState, useEffect } from "react";
import { ArrowUpRight, Play, Clock, Globe, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import BlurText from "./BlurText";

interface HeroProps {
  onStartVoyage: () => void;
  onOpenBoardingPass: () => void;
}

export default function Hero({ onStartVoyage, onOpenBoardingPass }: HeroProps) {
  // Stats interactivity: users can toggle metrics!
  const [stat1Index, setStat1Index] = useState(0);
  const [stat2Index, setStat2Index] = useState(0);
  const [showLiftoffConsole, setShowLiftoffConsole] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [consoleLine, setConsoleLine] = useState(0);

  const statsGroup1 = [
    { value: "34.5 Min", label: "Average videos watch time", desc: "Interactive briefing watch metrics" },
    { value: "162 Days", label: "Simulated Mars Transit", desc: "Estimated transit using Fusion Thrusters" },
    { value: "22.4 Min", label: "Solar comms latency", desc: "Signal delay at 1.5 AU standard orbit" }
  ];

  const statsGroup2 = [
    { value: "2.8B+", label: "Users across the globe", desc: "Interstellar connection network members" },
    { value: "86 Active", label: "Space Flight Hulls", desc: "Tethered vessels currently operating" },
    { value: "14.2B+", label: "Star-miles traveled", desc: "Cumulative distance of safety trials" }
  ];

  // Rotate stats occasionally to make the page dynamic
  useEffect(() => {
    const interval = setInterval(() => {
      setStat1Index((prev) => (prev + 1) % statsGroup1.length);
      setStat2Index((prev) => (prev + 1) % statsGroup2.length);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  // Launch console logs simulation
  const startLiftoffSimulation = () => {
    setShowLiftoffConsole(true);
    setConsoleLogs([
      "INITIALIZING MISSION ARCH_CONSOLE [V:2026.0]"
    ]);
    setConsoleLine(0);
  };

  useEffect(() => {
    if (!showLiftoffConsole) return;
    const steps = [
      "ESTABLISHING SECURE BEACON WITH LEO RANGE...",
      "STATUS: SUCCESS [99ms LATENCY]",
      "GRAVITY GENERATOR BOOTPULL: 1.0G NOMINAL",
      "CHECKING AEON-HEAVY PROPELLANT FUEL CELLS...",
      "ION CORE PRESSURE STATUS: SAFE [9400 kPa]",
      "WARPING LIQUID GLASS SHIELD MATRIX...",
      "AI FLIGHT PATH PREDICTION SYNCHRONIZED...",
      "LAUNCH SEQUENCE COMMENCED.",
      "STARSHIP SEPARATION IN T-10 SECONDS...",
    ];

    if (consoleLine < steps.length) {
      const timer = setTimeout(() => {
        setConsoleLogs((prev) => [...prev, steps[consoleLine]]);
        setConsoleLine((prev) => prev + 1);
      }, 700 + Math.random() * 800);
      return () => clearTimeout(timer);
    }
  }, [showLiftoffConsole, consoleLine]);

  return (
    <section className="relative min-h-screen bg-transparent flex flex-col justify-center pt-28 pb-16 z-10 overflow-hidden">
      
      {/* Decorative Star Particles Background */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{ animationDuration: "3s" }} />
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-white rounded-full animate-ping" style={{ animationDuration: "5s" }} />
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-indigo-400/30 blur-sm rounded-full" />
        <div className="absolute top-1/3 right-1/3 w-28 h-28 bg-white/[0.02] rounded-full blur-xl" />
      </div>

      {/* Main Hero Split Layout */}
      <div className="w-full px-4 sm:px-8 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 max-w-[1600px] mx-auto flex-1 z-10">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 flex flex-col items-start w-full text-left"
        >
          {/* Heading - Fluid display text with gorgeous sans-serif rendering for Sanskrit */}
          <BlurText
            text="मन्माना भव मद्भक्तो मद्याजी मां नमस्कुरु ।माम् एवैष्यसि सत्यं ते प्रतिजाने प्रियोऽसि मे ॥"
            className="text-4xl sm:text-5xl md:text-6xl font-sans font-medium text-white leading-normal max-w-2xl tracking-normal select-none"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 text-sm sm:text-base text-white/80 max-w-xl font-body font-light leading-relaxed"
          >
            Hi, I am Abhijeet, a Website UI Designer with a passion for creating clean, modern, and user-friendly digital experiences. I specialize in designing intuitive interfaces that enhance user engagement and help businesses achieve their goals.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap items-center gap-6 mt-8"
          >
            <button
              onClick={startLiftoffSimulation}
              className="text-sm font-semibold text-white/90 flex items-center gap-2 hover:text-white group transition-colors cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/25 transition-all">
                <Play className="w-3.5 h-3.5 fill-white" />
              </span>
              View Liftoff Telemetry
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT CONTENT (Numbers/Stats) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto"
        >
          {/* Stat Card 1 */}
          <div
            onClick={() => setStat1Index((prev) => (prev + 1) % statsGroup1.length)}
            className="liquid-glass card-radius p-6 w-full sm:w-[220px] flex flex-col justify-between aspect-square lg:aspect-auto lg:h-[225px] hover:bg-white/[0.08] active:scale-98 cursor-pointer group transition-all"
            title="Click to cycle metrics"
          >
            <div className="flex items-center justify-between w-full text-white/60 mb-auto">
              <Clock className="w-5 h-5 group-hover:text-white transition-colors" />
              <span className="text-[10px] uppercase font-mono tracking-widest bg-white/10 px-2 py-0.5 rounded-full select-none">Metric 01</span>
            </div>
            
            <div className="mt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stat1Index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-4xl tracking-[-1px] font-semibold leading-none font-heading italic text-white">
                    {statsGroup1[stat1Index].value}
                  </div>
                  <div className="text-xs text-white font-medium font-body mt-2">
                    {statsGroup1[stat1Index].label}
                  </div>
                  <div className="text-[10px] text-white/50 font-body font-light mt-1">
                    {statsGroup1[stat1Index].desc}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Stat Card 2 */}
          <div
            onClick={() => setStat2Index((prev) => (prev + 1) % statsGroup2.length)}
            className="liquid-glass card-radius p-6 w-full sm:w-[220px] flex flex-col justify-between aspect-square lg:aspect-auto lg:h-[225px] hover:bg-white/[0.08] active:scale-98 cursor-pointer group transition-all"
            title="Click to cycle metrics"
          >
            <div className="flex items-center justify-between w-full text-white/60 mb-auto">
              <Globe className="w-5 h-5 group-hover:text-white transition-colors" />
              <span className="text-[10px] uppercase font-mono tracking-widest bg-white/10 px-2 py-0.5 rounded-full select-none">Metric 02</span>
            </div>

            <div className="mt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stat2Index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-4xl tracking-[-1px] font-semibold leading-none font-heading italic text-white">
                    {statsGroup2[stat2Index].value}
                  </div>
                  <div className="text-xs text-white font-medium font-body mt-2">
                    {statsGroup2[stat2Index].label}
                  </div>
                  <div className="text-[10px] text-white/50 font-body font-light mt-1">
                    {statsGroup2[stat2Index].desc}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Liftoff Simulation Console Modal */}
      <AnimatePresence>
        {showLiftoffConsole && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-xl liquid-glass-strong card-radius p-6 md:p-8 flex flex-col h-[400px] border border-white/20 shadow-2xl relative"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
                  <span className="text-xs uppercase font-mono tracking-widest text-white/70">Terminal: Starship Telemetry</span>
                </div>
                <button
                  onClick={() => setShowLiftoffConsole(false)}
                  className="text-white/40 hover:text-white transition-colors text-xs uppercase font-mono tracking-widest border border-white/20 hover:border-white/50 px-2 py-1 rounded-md"
                >
                  Close Terminal
                </button>
              </div>

              <div className="flex-1 bg-black/60 font-mono text-xs text-green-400 p-4 rounded-xl overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 flex flex-col gap-2 border border-white/5 text-left select-text">
                {consoleLogs.map((log, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-white/40">&gt;</span> {log}
                  </motion.div>
                ))}
                {consoleLine < 9 && (
                  <div className="flex items-center gap-1 mt-1 text-green-400/80 animate-pulse">
                    <span>&gt;</span>
                    <span className="w-1.5 h-4 bg-green-400" />
                    <span className="text-[10px] text-white/40 font-mono ml-auto">Simulating thruster pre-flight diagnostic...</span>
                  </div>
                )}
                {consoleLine === 9 && (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-4 bg-gradient-to-r from-emerald-950/40 to-teal-900/40 border border-emerald-500/30 rounded-xl my-4 text-emerald-300 text-center flex flex-col items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-8 h-8 text-emerald-400 animate-bounce" />
                    <div>
                      <h4 className="font-semibold text-sm uppercase tracking-wide">All Flight Parameters Verified</h4>
                      <p className="text-[10px] text-emerald-400/80 mt-1 font-body">Ready for orbital escape. Claim your boarding pass below to receive personalized starship travel clearance.</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowLiftoffConsole(false);
                        onStartVoyage();
                      }}
                      className="mt-2 bg-emerald-400 hover:bg-emerald-300 active:scale-95 text-black px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider font-body cursor-pointer flex items-center gap-1"
                    >
                      Draft Passport <Sparkles className="w-3 h-3" />
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Partners (Bottom of Hero) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="w-full flex flex-col items-center gap-6 mt-20 sm:mt-24 pb-8 z-10"
      >
        <div className="liquid-glass rounded-full px-4 py-1.5 text-[10px] sm:text-xs font-medium text-white/95 tracking-wide select-none">
          Collaborating with top aerospace pioneers globally
        </div>
        
        {/* Animated conveyor or staggered list */}
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 md:gap-16 font-heading italic text-xl sm:text-2xl md:text-3xl tracking-tight text-white/80">
          {["Aeon", "Vela", "Apex", "Orbit", "Zeno"].map((pioneer, idx) => (
            <div key={pioneer} className="flex items-center gap-4 sm:gap-8 md:gap-16">
              <motion.span
                whileHover={{ scale: 1.1, color: "#ffffff" }}
                className="cursor-pointer transition-colors select-none"
              >
                {pioneer}
              </motion.span>
              {idx < 4 && <span className="w-1 h-1 bg-white/50 rounded-full shrink-0" />}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
