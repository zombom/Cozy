"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Sparkles, RefreshCcw, HeartHandshake, Music, Pause } from "lucide-react";

// --- AUDIO PLAYER ---
const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Looks for calm-music.mp3 in your public folder
    audioRef.current = new Audio("/calm-music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3; // Nice and soft background volume
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <button 
      onClick={togglePlay}
      className="fixed top-4 right-4 md:top-8 md:right-8 z-50 bg-white/40 backdrop-blur-md p-3 rounded-full border border-white/60 shadow-lg text-pink-700 hover:scale-110 active:scale-95 transition-transform flex items-center justify-center"
      aria-label="Toggle Music"
    >
      {isPlaying ? <Pause size={24} /> : <Music size={24} />}
    </button>
  );
};

// --- EMERGENCY CHOCOLATE SLIDER ---
const ChocolatePull = ({ onUnlock }) => {
  const [pull, setPull] = useState(0);

  const handleDrag = (e) => {
    setPull(e.target.value);
    if (e.target.value > 95) {
      onUnlock();
      setTimeout(() => setPull(0), 3000); 
    }
  };

  return (
    <div className="bg-white/30 backdrop-blur-md p-5 md:p-6 rounded-3xl border border-white/50 shadow-xl w-full text-center mt-4">
      <h3 className="text-orange-800 font-bold mb-1 md:mb-2 flex items-center justify-center gap-2 text-sm md:text-base">
        <Sparkles size={16} /> Emergency Distraction Slider <Sparkles size={16} />
      </h3>
      <p className="text-orange-900/70 text-xs md:text-sm mb-4">Pull the latch for an instant serotonin boost.</p>
      
      <div className="relative w-full h-14 bg-orange-200/50 rounded-full border-2 border-orange-300/50 overflow-hidden flex items-center px-1">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-orange-800/50 font-bold tracking-widest text-xs md:text-sm uppercase">Slide &rarr;</span>
        </div>
        <input 
          type="range" min="0" max="100" value={pull} onChange={handleDrag}
          className="absolute inset-0 w-full h-full opacity-0 cursor-grab active:cursor-grabbing z-10"
        />
        <motion.div 
          className="h-12 w-12 bg-linear-to-br from-orange-400 to-pink-500 rounded-full shadow-lg flex items-center justify-center pointer-events-none text-xl"
          style={{ x: `calc(${pull}% * 2.8)` }} 
        >
          🍫
        </motion.div>
      </div>
    </div>
  );
};

// --- NEON DOODLE PAD ---
const DoodlePad = () => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#f472b6"; 
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 5; 
  }, []);

  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    if (e.touches && e.touches.length > 0) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDrawing = (e) => {
    setIsDrawing(true);
    const { x, y } = getCoordinates(e);
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const { x, y } = getCoordinates(e);
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="bg-white/30 backdrop-blur-md p-4 md:p-5 rounded-3xl border border-white/50 shadow-xl h-full flex flex-col min-h-62.5">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-pink-800 font-bold text-sm">Distraction Pad</h3>
        <button onClick={clear} className="text-pink-600 hover:text-pink-800 p-1"><RefreshCcw size={18}/></button>
      </div>
      <canvas 
        ref={canvasRef} width={400} height={300}
        onPointerDown={startDrawing}
        onPointerMove={draw}
        onPointerUp={() => setIsDrawing(false)}
        onPointerLeave={() => setIsDrawing(false)}
        className="w-full flex-1 bg-white/20 rounded-2xl cursor-crosshair touch-none"
      />
    </div>
  );
};

// --- ZEN BREATHING FLOWER ---
const BreathingFlower = () => {
  const [phase, setPhase] = useState("Inhale...");

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(p => p === "Inhale..." ? "Hold..." : p === "Hold..." ? "Exhale..." : "Inhale...");
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white/30 backdrop-blur-md p-6 rounded-3xl border border-white/50 shadow-xl h-full flex flex-col items-center justify-center overflow-hidden min-h-50">
      <h3 className="text-teal-800 font-bold text-sm absolute top-4 left-4 md:top-5 md:left-5">Breathe</h3>
      <motion.div 
        animate={{ scale: phase === "Inhale..." ? 1.4 : phase === "Hold..." ? 1.4 : 1, rotate: 360 }}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        className="w-20 h-20 md:w-24 md:h-24 relative flex items-center justify-center mt-4"
      >
        {[0, 45, 90, 135].map((deg) => (
          <div key={deg} className="absolute w-24 h-8 bg-teal-400/30 rounded-full border border-teal-300/50" style={{ transform: `rotate(${deg}deg)` }} />
        ))}
        <div className="w-10 h-10 md:w-12 md:h-12 bg-yellow-200/80 backdrop-blur-sm rounded-full z-10 flex items-center justify-center shadow-lg">
          <HeartHandshake className="text-teal-600" size={18} />
        </div>
      </motion.div>
      <p className="text-teal-900 font-bold mt-8 md:mt-10 tracking-widest uppercase text-[10px] md:text-xs">{phase}</p>
    </div>
  );
};

// --- INFINITE BUBBLE WRAP ---
const BubbleWrap = () => {
  const [bubbles, setBubbles] = useState(Array(12).fill(false));

  const pop = (index) => {
    const newBubbles = [...bubbles];
    newBubbles[index] = true;
    setBubbles(newBubbles);
  };

  return (
    <div className="bg-white/30 backdrop-blur-md p-4 md:p-5 rounded-3xl border border-white/50 shadow-xl h-full flex flex-col min-h-50">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-purple-800 font-bold text-sm">Bubble Wrap</h3>
        <button onClick={() => setBubbles(Array(12).fill(false))} className="text-purple-600 hover:text-purple-800 p-1"><RefreshCcw size={18}/></button>
      </div>
      <div className="grid grid-cols-4 gap-4 flex-1 place-items-center">
        {bubbles.map((isPopped, i) => (
          <motion.button 
            key={i} onClick={() => pop(i)}
            animate={{ scale: isPopped ? 0.6 : 1, opacity: isPopped ? 0.3 : 1, backgroundColor: isPopped ? "#e9d5ff" : "#fdf4ff" }}
            className="w-12 h-12 md:w-10 md:h-10 rounded-full shadow-[inset_0_-2px_6px_rgba(0,0,0,0.1)] border border-purple-200"
          />
        ))}
      </div>
    </div>
  );
};

// --- MAIN DASHBOARD ---
export default function SunshineDashboard() {
  const [raining, setRaining] = useState(false);
  const notes = [
    "You are stronger than these cramps. 🌻",
    "Sending you a virtual heating pad. 🔥",
    "Take it easy today. You deserve to rest. 🛋️",
    "I can't take the pain away, but I can send digital snacks! 🍿"
  ];
  const [noteIdx, setNoteIdx] = useState(0);

  const triggerRain = () => {
    setRaining(true);
    setTimeout(() => setRaining(false), 5000);
  };

  return (
    <main className="min-h-dvh bg-linear-to-br from-[#ff9a9e] via-[#fecfef] to-[#ffc3a0] p-4 py-8 md:p-8 flex items-center justify-center font-sans overflow-x-hidden relative selection:bg-pink-300">
      
      {/* BACKGROUND ANIMATED GLOWS */}
      <div className="absolute top-0 left-0 w-125 h-125 bg-yellow-300/30 rounded-full blur-[100px] mix-blend-overlay animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-125 h-125 bg-teal-300/30 rounded-full blur-[100px] mix-blend-overlay animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />

      <AudioPlayer />

      {/* THE CHOCOLATE & FLOWER RAIN */}
      <AnimatePresence>
        {raining && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: -100, x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 400), rotate: 0 }}
                animate={{ y: (typeof window !== 'undefined' ? window.innerHeight : 900) + 100, rotate: 360 }}
                transition={{ duration: 2 + Math.random() * 2, ease: "linear" }}
                className="absolute text-3xl md:text-4xl filter drop-shadow-lg"
              >
                {["🍫", "🌸", "🍩", "🌻", "☕"][Math.floor(Math.random() * 5)]}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="w-full max-w-4xl z-10 flex flex-col gap-4 md:gap-6 mt-8 md:mt-0">
        
        {/* HEADER */}
        <div className="text-center mb-2">
          <h1 className="text-2xl md:text-5xl font-bold text-white drop-shadow-md flex items-center justify-center gap-2 md:gap-3 mb-2">
            <Sun className="text-yellow-200 w-8 h-8 md:w-10 md:h-10" /> A Little Sunshine
          </h1>
          <p className="text-white/90 text-sm md:text-base font-medium tracking-wide px-4">Built this just to keep you distracted. Hang in there, bestie!</p>
        </div>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          
          {/* Top: Care Note */}
          <div className="md:col-span-2 bg-white/40 backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-white/60 shadow-2xl flex flex-col justify-center items-center text-center cursor-pointer transition-transform active:scale-95 md:hover:scale-[1.02] min-h-40" onClick={() => setNoteIdx((p) => (p + 1) % notes.length)}>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-pink-700/70 font-bold mb-3 md:mb-4">Tap to flip note</span>
            <AnimatePresence mode="wait">
              <motion.p 
                key={noteIdx}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="text-xl md:text-3xl font-serif text-pink-900 italic leading-snug"
              >
                "{notes[noteIdx]}"
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Middle: Bubble Wrap */}
          <div className="md:h-64"><BubbleWrap /></div>

          {/* Middle: Breathing */}
          <div className="md:h-64"><BreathingFlower /></div>

          {/* Bottom: Doodle Pad */}
          <div className="md:col-span-2 md:h-64"><DoodlePad /></div>

        </div>

        {/* BOTTOM: THE CHOCOLATE SLIDER */}
        <ChocolatePull onUnlock={triggerRain} />

      </div>
    </main>
  );
}