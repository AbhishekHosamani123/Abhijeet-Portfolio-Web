import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Ship, Radio, Compass, Orbit, Sparkles, AlertCircle, Copy, Check } from "lucide-react";
import { VoyageState } from "../types";

interface VoyageArchitectProps {
  onClaimSpot: (voyage: VoyageState) => void;
  savedVoyage: VoyageState;
}

export default function VoyageArchitect({ onClaimSpot, savedVoyage }: VoyageArchitectProps) {
  const [passengerName, setPassengerName] = useState(savedVoyage.passengerName || "");
  const [destination, setDestination] = useState(savedVoyage.destination || "Mars");
  const [vessel, setVessel] = useState(savedVoyage.vessel || "Aeon-1 Heavy");
  const [propulsion, setPropulsion] = useState(savedVoyage.propulsion || "Nuclear Fusion Drive");
  const [crewRole, setCrewRole] = useState(savedVoyage.crewRole || "Mission Commander");

  const [aiLog, setAiLog] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const destinations = [
    { name: "Mars", distance: "54.6 Million km", gravity: "0.38G", note: "Crimson deserts, volcanic basalt flats" },
    { name: "Europa", distance: "628.3 Million km", gravity: "0.134G", note: "Sub-surface watery oceans under thick ice crust" },
    { name: "Titan", distance: "1.2 Billion km", gravity: "0.14G", note: "Thick methane atmosphere, hydrocarbon waves" },
    { name: "Kepler-186f", distance: "582 Light Years", gravity: "1.1G", note: "Habitable-zone Exo-world in distant M-dwarf orbit" }
  ];

  const vessels = [
    { name: "Aeon-1 Heavy", type: "Heavy Cargo Cruiser", capacity: "128 Crew", shielding: "Titanium Matrix" },
    { name: "Vela Starview Cruiser", type: "Interstellar Passenger Vessel", capacity: "450 Passengers", shielding: "Warped Liquid Glass" },
    { name: "Apex Solar Clipper", type: "Quantum Glider", capacity: "8 Crew Specialists", shielding: "Ionised Defense Shield" }
  ];

  const propulsions = [
    { name: "Nuclear Fusion Drive", safety: "99.8%", efficiency: "High Yield", output: "8,500 kN Thrust" },
    { name: "Laser-Warped Solar Sail", safety: "99.5%", efficiency: "Infinite Propellant", output: "Light-momentum thrust" },
    { name: "Quantum Ion-Thrust", safety: "98.9%", efficiency: "Relativistic Velocity", output: "14,500 kN Thruster core" }
  ];

  const crewRoles = [
    "Mission Commander",
    "Systems Security Architect",
    "Astrophysical Diagnostics Officer",
    "Pathfinder Exo-Cartographer"
  ];

  const handleGenerateLog = async () => {
    if (!passengerName.trim()) {
      setErrorMessage("Please enter an Explorer Name to authorize deep-space flight logs.");
      return;
    }
    setErrorMessage("");
    setIsGenerating(true);
    setAiLog("");

    try {
      const res = await fetch("/api/generate-voyage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination,
          vessel,
          propulsion,
          crewRole,
          passengerName: passengerName.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to draft custom celestial navigation log.");
      }

      setAiLog(data.log);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Celestial connection interrupted. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDraftPass = () => {
    if (!passengerName.trim()) {
      setErrorMessage("Please enter your Explorer Name before drafting your official boarding pass.");
      return;
    }

    const randomSeed = Math.floor(100000 + Math.random() * 900000).toString();
    onClaimSpot({
      passengerName: passengerName.trim(),
      destination,
      vessel,
      propulsion,
      crewRole,
      seed: randomSeed
    });
  };

  const copyLog = () => {
    navigator.clipboard.writeText(aiLog);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeDestInfo = destinations.find(d => d.name === destination) || destinations[0];
  const activeVesselInfo = vessels.find(v => v.name === vessel) || vessels[0];
  const activePropInfo = propulsions.find(p => p.name === propulsion) || propulsions[0];

  return (
    <section id="plan-launch" className="relative z-10 border-t border-white/10 select-none">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative min-h-screen bg-black/35 backdrop-blur-md flex flex-col py-24 px-4 sm:px-8 md:px-16 lg:px-20 w-full"
      >
        {/* Decorative Blur and mesh */}
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        <p className="text-xs sm:text-sm font-body text-white/50 mb-4 uppercase tracking-widest text-left">// Star Flight Planner</p>
        <h2 className="font-heading italic text-white text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px] text-left lowercase select-first-uppercase mb-12">
          Voyage<br/>architect
        </h2>

        {/* Bento Configurator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* CONFIGURATION COLUMN - LEFT (Lg: 7 Columns wide) */}
          <div className="lg:col-span-7 flex flex-col gap-6 w-full text-left">
            
            {/* Input explorer name card */}
            <div className="liquid-glass card-radius p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-white/80">
                <Compass className="w-5 h-5 text-indigo-400" />
                <h4 className="text-sm uppercase font-mono tracking-wider">Explorer Credentials</h4>
              </div>
              <div className="relative group">
                <input
                  type="text"
                  maxLength={40}
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  placeholder="Enter Explorer Name..."
                  className="w-full bg-white/[0.03] border border-white/10 text-white rounded-full px-6 py-4 placeholder-white/30 text-base font-body font-light focus:outline-none focus:border-white/40 focus:bg-white/[0.05] transition-all"
                />
                <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] text-white/40 font-mono tracking-widest uppercase select-none">Level 1 Clearance</span>
              </div>
            </div>

            {/* Travel Planet Selector card */}
            <div className="liquid-glass card-radius p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white/80">
                  <Orbit className="w-5 h-5 text-indigo-400" />
                  <h4 className="text-sm uppercase font-mono tracking-wider">Target Celestial coordinates</h4>
                </div>
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Wormhole Node locked</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-2">
                {destinations.map((d) => (
                  <button
                    key={d.name}
                    onClick={() => setDestination(d.name)}
                    className={`p-3 rounded-xl border flex flex-col gap-1 text-left transition-all hover:bg-white/10 cursor-pointer active:scale-95 ${
                      destination === d.name
                        ? "bg-white text-black border-white"
                        : "bg-white/[0.03] text-white border-white/10"
                    }`}
                  >
                    <span className="text-md font-heading font-semibold italic">{d.name}</span>
                    <span className={`text-[9px] font-body ${destination === d.name ? "text-black/60" : "text-white/40"}`}>{d.distance}</span>
                  </button>
                ))}
              </div>

              {/* Destination Details HUD preview */}
              <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl text-xs font-body font-light text-white/75 flex justify-between gap-4 mt-1">
                <div>
                  <span className="text-[9px] font-mono uppercase text-white/45 tracking-widest block">Core Environment Diagnostic</span>
                  <span className="text-white mt-1 block font-medium">&ldquo;{activeDestInfo.note}&rdquo;</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[9px] font-mono uppercase text-white/45 tracking-widest block">Gravity Scale</span>
                  <span className="text-indigo-300 font-semibold mt-1 block text-sm">{activeDestInfo.gravity}</span>
                </div>
              </div>
            </div>

            {/* Vessel & Propulsion dual selector card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Starship Select */}
              <div className="liquid-glass card-radius p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between text-white/80">
                  <span className="text-xs uppercase font-mono tracking-wider flex items-center gap-1.5"><Ship className="w-4 h-4" /> Vessel Class</span>
                  <span className="text-[9px] bg-white/10 text-white px-2 py-0.5 rounded-full select-none">Hulls</span>
                </div>

                <div className="flex flex-col gap-1.5 mt-1">
                  {vessels.map((v) => (
                    <button
                      key={v.name}
                      onClick={() => setVessel(v.name)}
                      className={`text-left p-2.5 rounded-lg border text-xs transition-all cursor-pointer active:scale-98 ${
                        vessel === v.name
                          ? "bg-white text-black border-white font-semibold"
                          : "bg-white/[0.02] text-white border-white/10 hover:bg-white/5"
                      }`}
                    >
                      <span className="block font-heading italic text-sm">{v.name}</span>
                      <span className={`text-[9px] block font-light leading-none mt-1 opacity-60`}>{v.type} ({v.shielding})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Propulsion Select */}
              <div className="liquid-glass card-radius p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between text-white/80">
                  <span className="text-xs uppercase font-mono tracking-wider flex items-center gap-1.5"><Sparkles className="w-4 h-4" /> propulsion system</span>
                  <span className="text-[9px] bg-white/10 text-white px-2 py-0.5 rounded-full select-none">Dyno</span>
                </div>

                <div className="flex flex-col gap-1.5 mt-1">
                  {propulsions.map((p) => (
                    <button
                      key={p.name}
                      onClick={() => setPropulsion(p.name)}
                      className={`text-left p-2.5 rounded-lg border text-xs transition-all cursor-pointer active:scale-98 ${
                        propulsion === p.name
                          ? "bg-white text-black border-white font-semibold"
                          : "bg-white/[0.02] text-white border-white/10 hover:bg-white/5"
                      }`}
                    >
                      <span className="block font-heading italic text-sm">{p.name}</span>
                      <span className={`text-[9px] block font-light leading-none mt-1 opacity-60`}>{p.output} (Safety: {p.safety})</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Crew Role selection card */}
            <div className="liquid-glass card-radius p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between text-white/80">
                <h4 className="text-sm uppercase font-mono tracking-wider">Crew Role Authorization</h4>
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Task Assignment</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1">
                {crewRoles.map((role) => (
                  <button
                    key={role}
                    onClick={() => setCrewRole(role)}
                    className={`py-2 px-1.5 rounded-lg border text-[10px] uppercase font-mono transition-all tracking-wider text-center cursor-pointer active:scale-95 ${
                      crewRole === role
                        ? "bg-white text-black font-semibold border-white"
                        : "bg-white/[0.02] text-white border-white/10 hover:bg-white/5"
                    }`}
                  >
                    {role.split(" ")[0]} {role.split(" ")[1] || ""}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* TELEMETRY & LOG GENERATOR DECK - RIGHT (Lg: 5 Columns wide) */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full text-left">
            
            {/* Live Flight Telemetry diagnostics */}
            <div className="liquid-glass card-radius p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between text-white/80">
                <span className="text-xs uppercase font-mono tracking-wider flex items-center gap-1.5"><Radio className="w-4 h-4 animate-pulse" /> Telemetry HUD</span>
                <span className="text-[10px] font-mono text-white/40 uppercase">LIVE DIAGNOSTICS</span>
              </div>

              <div className="flex flex-col gap-2.5 bg-black/40 border border-white/5 p-4 rounded-xl mt-1 text-xs font-mono font-light text-white/80">
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <span className="text-white/45">Target Destination:</span>
                  <span className="text-white font-medium font-heading italic text-sm">{destination}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-b-white/5">
                  <span className="text-white/45">Flight Vessel Class:</span>
                  <span className="text-white font-semibold">{vessel}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-b-white/5">
                  <span className="text-white/45">Propellant Spec:</span>
                  <span className="text-white font-semibold">{propulsion}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-b-white/5">
                  <span className="text-white/45">Safety Verification:</span>
                  <span className="text-emerald-400 font-bold uppercase select-none flex items-center gap-1">
                    🟢 {activePropInfo.safety} Checked
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs pt-1">
                  <span className="text-white/45">Shield Strength:</span>
                  <span className="text-indigo-400 font-bold">{activeVesselInfo.shielding}</span>
                </div>
              </div>
            </div>

            {/* AI Generator terminal block */}
            <div className="liquid-glass-strong card-radius p-6 flex flex-col gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.02] rounded-full blur-lg pointer-events-none" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-white/80">
                  <Sparkles className="w-4 h-4 text-indigo-300 animate-pulse" />
                  <span className="text-xs uppercase font-mono tracking-wider">AI Spacecraft Transit Log</span>
                </div>
                <span className="text-[9px] bg-white/10 text-white px-2 py-0.5 rounded-full select-none uppercase font-mono tracking-widest">Gemini Engine</span>
              </div>

              <p className="text-xs font-body text-white/60 leading-tight">
                Authorize the orbital computer to process your coordinates and generate a poetic Captain&apos;s Travel Log.
              </p>

              {/* Error handle segment */}
              {errorMessage && (
                <div className="p-3.5 bg-red-950/45 border border-red-500/30 text-red-300 rounded-xl text-xs font-body font-light flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Log text output terminal */}
              <div className="bg-black/60 border border-white/10 rounded-xl p-4 min-h-[160px] text-xs font-mono font-light text-white/90 leading-relaxed text-left relative group">
                <AnimatePresence mode="wait">
                  {isGenerating ? (
                    <motion.div
                      key="generating"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center p-6 gap-2"
                    >
                      <div className="w-6 h-6 rounded-full border-2 border-indigo-400/20 border-t-indigo-400 animate-spin" />
                      <span className="text-[10px] text-indigo-300 uppercase tracking-widest animate-pulse font-semibold mt-1">Refracting space log...</span>
                    </motion.div>
                  ) : aiLog ? (
                    <motion.div
                      key="log"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="whitespace-pre-wrap select-text h-full pr-6"
                    >
                      {aiLog}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white/30 font-body font-light"
                    >
                      <Compass className="w-8 h-8 opacity-40 mb-2 text-white animate-spin" style={{ animationDuration: '10s' }} />
                      <p className="text-xs max-w-[25ch]">Flight computer idle. Press authorize parameter button to prompt terminal.</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Copy Button */}
                {aiLog && !isGenerating && (
                  <button
                    onClick={copyLog}
                    className="absolute right-3.5 bottom-3.5 bg-white/10 hover:bg-white/25 text-white p-2 rounded-lg transition-all cursor-pointer border border-white/5 active:scale-95"
                    title="Copy travel log"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1.5">
                <button
                  onClick={handleGenerateLog}
                  disabled={isGenerating}
                  className="bg-white/10 hover:bg-white/20 active:scale-95 disabled:opacity-50 text-white rounded-full py-3.5 text-xs font-semibold uppercase tracking-wider font-body cursor-pointer text-center select-none border border-white/10 transition-all flex items-center justify-center gap-1.5 shadow-md"
                >
                  Authorize Space Log
                </button>
                <button
                  onClick={handleDraftPass}
                  className="bg-white text-black hover:bg-white/95 active:scale-95 text-xs font-bold uppercase tracking-wider font-body cursor-pointer text-center select-none rounded-full py-3.5 transition-all shadow-lg flex items-center justify-center gap-1.5"
                >
                  Draft Official Flight Pass
                </button>
              </div>

            </div>
            
          </div>

        </div>

      </div>
      </motion.div>
    </section>
  );
}
