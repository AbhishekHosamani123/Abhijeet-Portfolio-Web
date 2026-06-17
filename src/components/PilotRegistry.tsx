import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { X, Sparkles, Orbit, Ship, Compass } from "lucide-react";
import { VoyageState } from "../types";

interface PilotRegistryProps {
  onClose: () => void;
  onRegister: (voyage: VoyageState) => void;
  currentVoyage: VoyageState;
}

export default function PilotRegistry({ onClose, onRegister, currentVoyage }: PilotRegistryProps) {
  const [passengerName, setPassengerName] = useState(currentVoyage.passengerName || "");
  const [destination, setDestination] = useState(currentVoyage.destination || "Mars Prime");
  const [vessel, setVessel] = useState(currentVoyage.vessel || "Aeon-1 Heavy");
  const [crewRole, setCrewRole] = useState(currentVoyage.crewRole || "Mission Commander");
  const [propulsion, setPropulsion] = useState(currentVoyage.propulsion || "Nuclear Fusion Drive");

  // Destination options with mapping of propulsion and vessels
  const destinations = [
    { name: "Mars Prime", vessel: "Aeon-1 Heavy Carrier", propulsion: "Nuclear Fusion Drive" },
    { name: "Europa Abyss", vessel: "Vela Starview Clipper", propulsion: "Quantum Gravity Engine" },
    { name: "Titan Kraken", vessel: "Apex Solar Voyager", propulsion: "Ion Plasma Drive" }
  ];

  const roles = [
    "Mission Commander",
    "Voyage Archivist",
    "Systems Architect",
    "Propulsion Engineer",
    "Exploration Specialist"
  ];

  const handleDestinationChange = (destName: string) => {
    const selected = destinations.find(d => d.name === destName);
    if (selected) {
      setDestination(selected.name);
      setVessel(selected.vessel);
      setPropulsion(selected.propulsion);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!passengerName.trim()) {
      alert("Please provide terminal authorization by entering your name.");
      return;
    }

    const newVoyage: VoyageState = {
      destination,
      vessel,
      propulsion,
      crewRole,
      passengerName: passengerName.trim(),
      seed: String(Math.floor(Math.random() * 899999) + 100000)
    };

    onRegister(newVoyage);
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-lg liquid-glass-strong rounded-[2rem] border border-white/20 shadow-2xl p-6 sm:p-8 text-left select-none overflow-hidden bg-gradient-to-br from-white/[0.04] to-transparent"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent pointer-events-none" />

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Orbit className="w-5 h-5 text-indigo-400 animate-spin" style={{ animationDuration: "12s" }} />
            <h3 className="font-heading italic text-2xl text-white">Pilot Registry</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 active:scale-90 transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-white/60 mb-6 leading-relaxed">
          Log your explorer credentials to draft your Deep-Space Passenger Voucher clearance for Outbound's maiden voyages.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Pilgrim Name */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider font-mono text-white/50 mb-1.5 font-semibold">
              Explorer Full Name
            </label>
            <input
              type="text"
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
              placeholder="e.g. Commander Shepard"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-white/20"
              maxLength={40}
              required
            />
          </div>

          {/* Destination select */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider font-mono text-white/50 mb-1.5 font-semibold">
              Mission Destination
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {destinations.map((d) => {
                const isSelected = destination === d.name;
                return (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => handleDestinationChange(d.name)}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col justify-between items-center h-22 select-none ${
                      isSelected
                        ? "bg-white border-white text-black"
                        : "bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:border-white/20"
                    }`}
                  >
                    <Compass className={`w-4 h-4 mb-2 ${isSelected ? "text-indigo-600" : "text-indigo-300"}`} />
                    <span className="text-[11px] font-medium leading-none tracking-tight">{d.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crew Allocation */}
          <div>
            <label className="block text-[10px] uppercase tracking-wider font-mono text-white/50 mb-1.5 font-semibold">
              Crew Allocation Role
            </label>
            <div className="relative">
              <select
                value={crewRole}
                onChange={(e) => setCrewRole(e.target.value)}
                className="w-full bg-[#0d0d0e] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all cursor-pointer appearance-none"
              >
                {roles.map((r) => (
                  <option key={r} value={r} className="bg-[#121214] text-white">
                    {r}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40 text-xs">
                ▼
              </div>
            </div>
          </div>

          {/* Dynamic Vessel Metadata display (Aesthetic, non-larpy, just shows selection consequences) */}
          <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-white/40">Vessel Class:</span>
              <span className="text-indigo-200 font-mono flex items-center gap-1">
                <Ship className="w-3 h-3 text-indigo-400" /> {vessel}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Drive Core:</span>
              <span className="text-white/80 font-mono">{propulsion}</span>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-white text-black py-3.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white/95 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-1.5 group mt-4 shadow-lg"
          >
            Claim Boarding Pass <Sparkles className="w-3.5 h-3.5" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
