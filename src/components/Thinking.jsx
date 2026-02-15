import React, { useState, useEffect } from 'react';

const Thinking = () => {
  const [isThinking, setIsThinking] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Random blink effect (only while neutral)
  useEffect(() => {
    if (isThinking) return;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isThinking]);

  const triggerThinking = () => {
    if (isThinking) return;
    setIsThinking(true);
    setTimeout(() => setIsThinking(false), 6000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container */}
      <div className={`w-80 h-80 bg-gradient-to-br transition-all duration-700 rounded-[64px] border-[6px] flex flex-col items-center justify-center relative 
        ${isThinking 
          ? 'from-zinc-800 to-zinc-900 border-cyan-400/30 shadow-[0_0_50px_rgba(34,211,238,0.1)]' 
          : 'from-zinc-800 to-zinc-950 border-zinc-700/50 shadow-[0_0_60px_rgba(0,0,0,0.8)]'
        }`}>
        
        {/* Eyebrows - Asymmetrical lift */}
        <div className="flex justify-between w-60 mb-2 px-4">
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-500 ${
            isThinking ? 'rotate-[-10deg] -translate-y-8 opacity-100' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-500 ${
            isThinking ? 'rotate-0 -translate-y-2 translate-x-1 opacity-80' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative">
          
          {/* Left Eye - Remains open/alert */}
          <div className={`bg-cyan-400 transition-all duration-500 ease-in-out relative flex items-center justify-center ${
            isThinking 
              ? 'w-16 h-16 rounded-[40px] shadow-[0_0_40px_rgba(34,211,238,0.6)]' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6 shadow-none' 
                : 'w-16 h-16 rounded-[40px] translate-y-0 shadow-[0_0_40px_rgba(34,211,238,0.6)]'
          }`}>
          </div>

          {/* Right Eye - Squinting (Narrowed) */}
          <div className={`bg-cyan-400 transition-all duration-500 ease-in-out relative flex items-center justify-center ${
            isThinking 
              ? 'w-16 h-6 rounded-[20px] translate-y-4 shadow-[0_0_30px_rgba(34,211,238,0.4)]' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6 shadow-none' 
                : 'w-16 h-16 rounded-[40px] translate-y-0 shadow-[0_0_40px_rgba(34,211,238,0.6)]'
          }`}>
          </div>
        </div>

        {/* MOUTH - Slanted/Thinking Pucker */}
        <div className="relative h-12 flex items-center justify-center">
            <div className={`
              bg-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.5)]
              transition-all duration-500
              ${isThinking 
                ? 'w-8 h-4 rounded-[10px] -rotate-6 translate-x-4 translate-y-2 opacity-90' 
                : 'w-12 h-4 rounded-t-[5px] rounded-b-[20px] translate-y-6 opacity-50'
              }
            `}></div>
        </div>

        {/* Glass Reflection */}
        <div className="absolute top-6 left-8 w-24 h-12 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      {/* Control Button */}
      <button 
        onClick={triggerThinking}
        disabled={isThinking}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-500
          ${isThinking 
            ? 'bg-zinc-900 text-cyan-500 border border-zinc-800 cursor-wait' 
            : 'bg-cyan-500 hover:bg-cyan-400 hover:shadow-[0_0_50px_rgba(34,211,238,0.4)] active:scale-95 text-zinc-950'
          }`}
      >
        {isThinking ? "THINKING..." : "SEND QUERY"}
      </button>

      <div className="mt-8 text-zinc-600 text-[10px] font-mono tracking-widest uppercase">
        {isThinking ? "Logic: Heuristic_Analysis_In_Progress" : "Status: Subtle_Joy_Standby"}
      </div>
    </div>
  );
};

export default Thinking;