import React, { useState, useEffect } from 'react';

const Angry = () => {
  const [isAngry, setIsAngry] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Random blink effect (only while neutral)
  useEffect(() => {
    if (isAngry) return;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isAngry]);

  const triggerAngry = () => {
    if (isAngry) return;
    setIsAngry(true);
    setTimeout(() => setIsAngry(false), 8000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container - Glows red when angry */}
      <div className={`w-80 h-80 bg-gradient-to-br transition-all duration-500 rounded-[4rem] border-[6px] flex flex-col items-center justify-center relative 
        ${isAngry 
          ? 'from-zinc-900 to-red-950 border-red-900/50 shadow-[0_0_80px_rgba(220,38,38,0.3)]' 
          : 'from-zinc-800 to-zinc-950 border-zinc-700/50 shadow-[0_0_60px_rgba(0,0,0,0.8)]'
        }`}>
        
        {/* Eyebrows - Sharp inward V-shape */}
        <div className="flex justify-between w-60 mb-2 px-4">
          <div className={`w-14 h-2.5 transition-all duration-500 ease-in-out ${
            isAngry 
              ? 'bg-red-500 rotate-[25deg] translate-y-4 translate-x-2 shadow-[0_0_15px_rgba(220,38,38,0.8)]' 
              : 'bg-cyan-300 rotate-0 translate-y-0 opacity-60 rounded-full'
          } rounded-full`}></div>
          <div className={`w-14 h-2.5 transition-all duration-500 ease-in-out ${
            isAngry 
              ? 'bg-red-500 -rotate-[25deg] translate-y-4 -translate-x-2 shadow-[0_0_15px_rgba(220,38,38,0.8)]' 
              : 'bg-cyan-300 rotate-0 translate-y-0 opacity-60 rounded-full'
          } rounded-full`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative">
          
          {/* Left Eye - Slanted and narrowed */}
          <div className={`transition-all duration-500 relative overflow-hidden ${
            isBlinking && !isAngry ? 'h-1 translate-y-6 bg-cyan-400' : 
            isAngry ? 'w-18 h-12 bg-red-500 rounded-t-full rounded-b-lg rotate-[15deg] shadow-[0_0_40px_rgba(220,38,38,0.6)] animate-pulse' : 
            'w-16 h-16 bg-cyan-400 rounded-[40px] shadow-[0_0_40px_rgba(34,211,238,0.6)]'
          }`}>
             {/* Glitch effect inside eyes when angry */}
             {isAngry && <div className="absolute inset-0 bg-white/20 animate-ping"></div>}
          </div>

          {/* Right Eye */}
          <div className={`transition-all duration-500 relative overflow-hidden ${
            isBlinking && !isAngry ? 'h-1 translate-y-6 bg-cyan-400' : 
            isAngry ? 'w-18 h-12 bg-red-500 rounded-t-full rounded-b-lg rotate-[-15deg] shadow-[0_0_40px_rgba(220,38,38,0.6)] animate-pulse' : 
            'w-16 h-16 bg-cyan-400 rounded-[40px] shadow-[0_0_40px_rgba(34,211,238,0.6)]'
          }`}>
             {isAngry && <div className="absolute inset-0 bg-white/20 animate-ping"></div>}
          </div>
        </div>

        {/* MOUTH - Aggressive wide rectangle / grimace */}
        <div className="relative h-12 flex items-center justify-center">
            <div className={`
              transition-all duration-500 ease-in-out
              ${isAngry 
                ? 'w-28 h-6 bg-red-500 rounded-md translate-y-4 shadow-[0_0_20px_rgba(220,38,38,0.4)] animate-shake' 
                : 'bg-cyan-400 w-12 h-4 rounded-b-[20px] rounded-t-[5px] translate-y-6 opacity-50 shadow-[0_10px_30px_rgba(34,211,238,0.5)]'
              }
            `}></div>
        </div>

        {/* Glass Reflection */}
        <div className="absolute top-6 left-8 w-24 h-12 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      {/* Control Button */}
      <button 
        onClick={triggerAngry}
        disabled={isAngry}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-500
          ${isAngry 
            ? 'bg-red-950 text-red-500 border border-red-900 cursor-not-allowed' 
            : 'bg-cyan-500 hover:bg-cyan-400 hover:shadow-[0_0_50px_rgba(34,211,238,0.4)] active:scale-95 text-zinc-950'
          }`}
      >
        {isAngry ? "CORE_OVERHEATING" : "DANGER MODE"}
      </button>

      {/* Custom Shake Animation */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateY(16px) translateX(0); }
          25% { transform: translateY(16px) translateX(-2px); }
          75% { transform: translateY(16px) translateX(2px); }
        }
        .animate-shake {
          animation: shake 0.1s infinite;
        }
      `}</style>
    </div>
  );
};

export default Angry;