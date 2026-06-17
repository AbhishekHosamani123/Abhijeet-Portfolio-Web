import { useState } from "react";
import { motion } from "motion/react";
import { Plane, Compass, Copy, Check, Download, RefreshCw, X, ShieldCheck } from "lucide-react";
import { VoyageState } from "../types";

interface BoardingPassProps {
  voyage: VoyageState;
  onClose: () => void;
}

export default function BoardingPass({ voyage, onClose }: BoardingPassProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Format Star Date: e.g. SD-2026.172
  const today = new Date();
  const starDate = `SD-${today.getFullYear()}.${Math.floor(Math.random() * 800 + 100)}`;

  const handleCopyClearance = () => {
    const textToCopy = `// VENTURE PAST OUR SKY // DEEP-SPACE CLEARANCE VOUCHER
Star Date Clearance: ${starDate}
Traveler Name: ${voyage.passengerName}
Destination: Outbound Transit to ${voyage.destination}
Vessel Hull: ${voyage.vessel}
Propulsion Core: ${voyage.propulsion}
Assigned Crew Role: ${voyage.crewRole}
Flight Pass ID: VOY-${voyage.seed}

Cleared for launching. Pre-flight prechecks: NOMINAL.`;
    
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTicket = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert("Personalized boarding pass downloaded to local star-drive index.");
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 z-50 overflow-y-auto">
      
      {/* Outer Hologram Circle Glow background */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-indigo-500/[0.03] blur-3xl pointer-events-none" />

      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 50, opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="relative w-full max-w-2xl overflow-hidden card-radius border border-white/20 shadow-2xl p-6 sm:p-8 bg-gradient-to-br from-white/[0.03] to-white/[0.01]"
      >
        {/* Hologram Flare Lines */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent pointer-events-none" />

        {/* Modal Header */}
        <div className="flex justify-between items-center pb-6 border-b border-white/10 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-[10px] tracking-widest font-mono text-white/50 uppercase select-none">Celestial boarding authority</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 active:scale-90 transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* PHYSICAL-STYLE TICKET WRAPPER */}
        <div className="relative group overflow-hidden bg-black/40 border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row gap-6 justify-between text-left select-none">
          
          {/* Main Flight Info Left (2/3 width) */}
          <div className="flex-1 flex flex-col justify-between gap-5 border-r border-dashed border-white/15 md:pr-6">
            
            {/* Passenger & Star Date segment */}
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[9px] uppercase font-mono tracking-wider text-white/45">Passenger Credentials</span>
                <h3 className="text-xl font-heading font-semibold text-white tracking-wide mt-1 truncate max-w-[280px]">
                  {voyage.passengerName}
                </h3>
              </div>
              <div className="text-right whitespace-nowrap">
                <span className="text-[9px] uppercase font-mono tracking-wider text-white/45">Launch Date</span>
                <p className="text-xs font-mono font-semibold text-white/90 mt-1">{starDate}</p>
              </div>
            </div>

            {/* Travel Route Segment */}
            <div className="flex justify-between items-center gap-4 bg-white/[0.02] border border-white/5 p-3 rounded-xl">
              <div>
                <span className="text-[8px] uppercase font-mono text-white/40 tracking-widest">Departure Node</span>
                <h4 className="text-sm font-heading font-semibold text-white">SOL-System [EARTH]</h4>
              </div>
              <div className="flex flex-col items-center flex-1">
                <Plane className="w-3.5 h-3.5 rotate-45 text-indigo-400 animate-pulse" />
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent mt-1" />
              </div>
              <div className="text-right">
                <span className="text-[8px] uppercase font-mono text-white/40 tracking-widest">Arrival Node</span>
                <h4 className="text-sm font-heading font-semibold text-indigo-300 italic">{voyage.destination}</h4>
              </div>
            </div>

            {/* Vessel particulars */}
            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="text-[8px] uppercase text-white/40 tracking-wider block">Assigned Vessel Class</span>
                <span className="text-white font-medium block mt-1">{voyage.vessel}</span>
              </div>
              <div>
                <span className="text-[8px] uppercase text-white/40 tracking-wider block">Assigned Crew Role</span>
                <span className="text-indigo-200 font-semibold block mt-1 truncate max-w-[170px] uppercase text-[10px] tracking-wide">
                  {voyage.crewRole}
                </span>
              </div>
            </div>

            {/* Propulsion spec */}
            <div className="text-xs font-mono pt-3 border-t border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[8px] uppercase text-white/45 tracking-wider">Engine Drive System</span>
                <p className="text-white/80 font-medium mt-0.5">{voyage.propulsion}</p>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[10px] tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full select-none uppercase">
                <ShieldCheck className="w-3.5 h-3.5" /> Clearance OK
              </div>
            </div>

          </div>

          {/* Scannable Stub Right (1/3 width) */}
          <div className="w-full md:w-[150px] shrink-0 flex flex-col md:justify-between items-center md:items-end justify-center text-center md:text-right gap-4">
            
            {/* Flight Voucher Number */}
            <div className="w-full">
              <span className="text-[9px] uppercase font-mono tracking-wider text-white/45 block">Flight Seed Key</span>
              <p className="text-md font-mono font-bold text-white/95 mt-1 block">VOY-{voyage.seed}</p>
            </div>

            {/* Simulated QR Code bar blocks */}
            <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-xl p-2 relative flex items-center justify-center pointer-events-none select-none">
              <div className="grid grid-cols-6 gap-0.5 w-full h-full opacity-80">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    className={`rounded-[1px] ${
                      (i * 7 + 13) % 4 === 0 || i % 6 === 0 || i === i || (i > 14 && i < 22)
                        ? "bg-white"
                        : "bg-transparent"
                    }`}
                  />
                ))}
              </div>
              {/* Hologram corner marks */}
              <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 border-t border-l border-indigo-400" />
              <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 border-t border-r border-indigo-400" />
              <div className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 border-b border-l border-indigo-400" />
              <div className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 border-b border-r border-indigo-400" />
            </div>

            {/* Regulatory index label */}
            <div className="text-[9px] font-mono text-white/35">
              <span>EST. LAUNCH CADENCE</span>
              <p className="font-semibold text-white/50 mt-0.5">TERRA-COORD 2026</p>
            </div>

          </div>

        </div>

        {/* Action Panel */}
        <div className="mt-8 flex flex-wrap gap-3 items-center justify-between border-t border-white/10 pt-6">
          <p className="text-[10px] text-white/40 font-mono text-left max-w-xs md:max-w-md select-none">
            * This passport clearance represents standard interstellar transit eligibility on simulated systems of Apex/Aeon flight carriers. Safe travels past our sky.
          </p>
          
          <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0 justify-end">
            <button
              onClick={handleCopyClearance}
              className="px-4 py-2.5 bg-white/5 hover:bg-white/15 text-xs text-white uppercase tracking-wider font-semibold font-body rounded-full transition-all flex items-center gap-2 cursor-pointer border border-white/10"
            >
              {copied ? (
                <>
                  Copied Voucher <Check className="w-3.5 h-3.5 text-emerald-400" />
                </>
              ) : (
                <>
                  Copy Credentials <Copy className="w-3.5 h-3.5" />
                </>
              )}
            </button>
            <button
              onClick={handleDownloadTicket}
              disabled={downloading}
              className="px-5 py-2.5 bg-white space-x-1 cursor-pointer text-xs text-black uppercase tracking-wider font-bold font-body rounded-full transition-all flex items-center gap-2"
            >
              {downloading ? (
                <>
                  Downloading <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                </>
              ) : (
                <>
                  Save Voucher <Download className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
