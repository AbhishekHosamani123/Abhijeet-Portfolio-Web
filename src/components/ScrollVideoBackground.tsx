import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

interface ScrollVideoBackgroundProps {
  src: string;
  className?: string;
  onLoaded?: () => void;
}

// Highly reliable cosmic space streams including the direct catbox MP4
const FALLBACK_STREAMS = [
  "https://files.catbox.moe/mv546s.mp4", // Premium high-fidelity direct MP4 space background
  "https://stream.mux.com/v69Elv7uS676g7v7SFSv0266Bt01vN7CH7.m3u8" // Backup ambient HLS
];

export default function ScrollVideoBackground({
  src,
  className = "",
  onLoaded,
}: ScrollVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [bufferProgress, setBufferProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Refs for tracking throttle seeking state
  const currentTargetRef = useRef(0);
  const seekPendingRef = useRef(false);
  const hlsRef = useRef<Hls | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    let didFail = false;

    // Resolve the source URL
    let resolvedSrc = src;
    if (src.includes("anonmp4") && src.includes("/v/")) {
      const parts = src.split("/v/");
      const videoID = parts[parts.length - 1].split(/[?#]/)[0]; // strip query parameters
      if (videoID) {
        resolvedSrc = `https://stream.mux.com/${videoID}.m3u8`;
      }
    }

    // Determine if it is HLS manifest (requires hls.js) or direct video binary (MP4)
    const isHls = resolvedSrc.includes(".m3u8") || (src.includes("anonmp4") && src.includes("/v/"));

    // Direct seeking function (the doSeek loop)
    const doSeek = () => {
      if (!video) return;
      if (!video.seeking) {
        // Safe bounds
        const duration = video.duration || 0;
        if (duration > 0) {
          const target = Math.max(0, Math.min(currentTargetRef.current, duration - 0.1));
          video.currentTime = target;
        }
        seekPendingRef.current = false;
      } else {
        seekPendingRef.current = true;
      }
    };

    // Simulated progress countdown for elegant user expectation
    let progressInterval = setInterval(() => {
      setBufferProgress((prev) => {
        if (prev >= 98) {
          clearInterval(progressInterval);
          return 98;
        }
        const step = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + step, 98);
      });
    }, 100);

    const updateRealProgress = () => {
      if (!video || !video.duration || video.duration === Infinity) return;
      let maxBuffered = 0;
      for (let i = 0; i < video.buffered.length; i++) {
        const endValue = video.buffered.end(i);
        if (endValue > maxBuffered) {
          maxBuffered = endValue;
        }
      }
      const pct = Math.min((maxBuffered / video.duration) * 100, 100);
      setBufferProgress((prev) => Math.max(prev, Math.floor(pct)));
    };

    // Trigger fallback if the main stream exhibits fatal issues or doesn't start loading
    const loadFallback = () => {
      if (didFail) return;
      didFail = true;
      console.warn("Primary stream load failed or timed out. Initiating premium space fallback...");

      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }

      // Use the direct catbox MP4 space background (incredibly stable and fast)
      video.removeAttribute("src");
      video.src = FALLBACK_STREAMS[0];
      video.load();
    };

    // Set media attributes
    video.setAttribute("playsinline", "true");
    video.setAttribute("muted", "true");
    video.muted = true;
    video.playsInline = true;

    // Load with Hls.js if isHls and Hls is supported
    if (isHls && Hls.isSupported()) {
      hls = new Hls({
        maxBufferLength: 120,
        maxMaxBufferLength: 600,
        maxBufferSize: 200 * 1024 * 1024,
        startPosition: 0,
        autoStartLoad: true,
      });

      hlsRef.current = hls;
      hls.loadSource(resolvedSrc);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (hls) {
          const maxLevel = hls.levels.length - 1;
          hls.currentLevel = maxLevel;
          hls.startLevel = maxLevel;
        }
      });

      hls.on(Hls.Events.FRAG_BUFFERED, () => {
        updateRealProgress();
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        console.warn("HLS loading feedback error:", data);
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls?.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls?.recoverMediaError();
              break;
            default:
              loadFallback();
              break;
          }
        }
      });
    } else {
      // Native MP4 direct link playback or Safari native HLS
      video.src = resolvedSrc;
      video.addEventListener("progress", updateRealProgress);
      video.load();
    }

    // Monitor when frames are ready to dismiss loading overlay
    const handleCanPlay = () => {
      clearInterval(progressInterval);
      setBufferProgress(100);
      setIsLoading(false);
      if (onLoaded) onLoaded();

      // Trigger standard video setup
      video.play().then(() => {
        video.pause(); // Scrape scrub controlling playhead directly
      }).catch(() => {
        video.pause();
      });
    };

    const handleSeeked = () => {
      if (seekPendingRef.current) {
        doSeek();
      }
    };

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("canplaythrough", handleCanPlay);
    video.addEventListener("loadeddata", handleCanPlay);
    video.addEventListener("playing", handleCanPlay);
    video.addEventListener("seeked", handleSeeked);

    // Native source load failure detector
    const handleNativeError = () => {
      console.warn("Native video error encountered.");
      loadFallback();
    };
    video.addEventListener("error", handleNativeError);

    // Scroll scrubbing triggers
    let scrollTriggerInstance: ScrollTrigger | null = null;

    const initScrollTrigger = () => {
      const duration = video.duration;
      if (!duration || duration === Infinity) return;

      if (scrollTriggerInstance) {
        scrollTriggerInstance.kill();
      }

      scrollTriggerInstance = ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.1, // Super smooth lerp
        onUpdate: (self) => {
          const dur = video.duration;
          if (!dur || dur === Infinity || isNaN(self.progress)) return;
          const targetTime = self.progress * dur;
          currentTargetRef.current = targetTime;
          doSeek();
        },
      });
    };

    // Bind metadata events
    if (video.duration && video.duration !== Infinity) {
      initScrollTrigger();
    } else {
      video.addEventListener("durationchange", initScrollTrigger);
      video.addEventListener("loadedmetadata", initScrollTrigger);
      video.addEventListener("loadeddata", initScrollTrigger);
    }

    // STRICT safety catch to avoid staying in black screen forever if browser holds triggers
    const safetyTimeout = setTimeout(() => {
      clearInterval(progressInterval);
      setBufferProgress(100);
      setIsLoading(false);
      if (onLoaded) onLoaded();
      
      if (!video.duration || video.duration === Infinity) {
        loadFallback();
      }
    }, 2800);

    // Clean up hook
    return () => {
      clearInterval(progressInterval);
      clearTimeout(safetyTimeout);
      if (hls) {
        hls.destroy();
      }
      if (video) {
        video.removeEventListener("progress", updateRealProgress);
        video.removeEventListener("canplay", handleCanPlay);
        video.removeEventListener("canplaythrough", handleCanPlay);
        video.removeEventListener("loadeddata", handleCanPlay);
        video.removeEventListener("playing", handleCanPlay);
        video.removeEventListener("seeked", handleSeeked);
        video.removeEventListener("error", handleNativeError);
        video.removeEventListener("durationchange", initScrollTrigger);
        video.removeEventListener("loadedmetadata", initScrollTrigger);
      }
      if (scrollTriggerInstance) {
        scrollTriggerInstance.kill();
      }
    };
  }, [src, onLoaded]);

  return (
    <>
      {/* Loading Block overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center gap-4">
          <div className="relative font-heading italic text-5xl lowercase text-white tracking-widest animate-pulse select-none">
            a
            <div className="absolute inset-0 bg-white/15 blur-xl rounded-full" />
          </div>
          <div className="font-sans text-xs uppercase tracking-widest text-white/60">
            Stabilizing Starfield... {bufferProgress}%
          </div>
          <div className="w-32 h-[1px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-300"
              style={{ width: `${bufferProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Video Canvas Container */}
      <div
        ref={wrapperRef}
        className="fixed top-0 left-0 w-full h-full z-0 scale-100 origin-center pointer-events-none overflow-hidden"
      >
        <video
          ref={videoRef}
          className={`w-full h-full object-cover scale-100 pointer-events-none ${className}`}
          muted
          playsInline
          crossOrigin="anonymous"
          preload="auto"
        />
      </div>
    </>
  );
}
