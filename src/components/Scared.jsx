import React, { useState, useEffect } from 'react';

const Scared = () => {
  const [isScared, setIsScared] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    if (isScared) return;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isScared]);

  const triggerScared = () => {
    if (isScared) return;
    setIsScared(true);
    // Increased duration for the drama
    setTimeout(() => setIsScared(false), 7000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container - Shrinks and trembles */}
      <div className={`w-80 h-80 bg-gradient-to-br transition-all duration-700 rounded-[64px] border-[6px] flex flex-col items-center justify-center relative overflow-hidden
        ${isScared 
          ? 'from-zinc-900 to-indigo-950 border-cyan-900/50 scale-90 animate-[tremble_0.1s_infinite] shadow-[inset_0_0_100px_rgba(0,0,0,1)]' 
          : 'from-zinc-800 to-zinc-950 border-zinc-700/50 scale-100 shadow-[0_0_60px_rgba(0,0,0,0.8)]'
        }`}>
        
        {/* Eyebrows - Slanted down-inward (Sad/Scared) */}
        <div className="flex justify-between w-60 mb-2 px-4 z-10">
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-500 ${
            isScared ? 'translate-y-4 rotate-[20deg] opacity-100' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-500 ${
            isScared ? 'translate-y-4 rotate-[-20deg] opacity-100' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative z-10">
          
          {/* Left Eye - Tiny Pupil shivering inside big eye */}
          <div className={`bg-cyan-400 transition-all duration-500 ease-in-out relative flex items-center justify-center overflow-hidden ${
            isScared 
              ? 'w-16 h-16 rounded-[100px] shadow-[0_0_20px_rgba(34,211,238,0.4)]' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6' 
                : 'w-16 h-16 rounded-[40px] translate-y-0'
          }`}>
             {isScared && (
               <div className="w-6 h-6 bg-zinc-950 rounded-full animate-ping opacity-80"></div>
             )}
          </div>

          {/* Right Eye */}
          <div className={`bg-cyan-400 transition-all duration-500 ease-in-out relative flex items-center justify-center overflow-hidden ${
            isScared 
              ? 'w-16 h-16 rounded-[100px] shadow-[0_0_20px_rgba(34,211,238,0.4)]' 
              : isBlinking 
                ? 'w-16 h-1 rounded-[100px] translate-y-6' 
                : 'w-16 h-16 rounded-[40px] translate-y-0'
          }`}>
             {isScared && (
               <div className="w-6 h-6 bg-zinc-950 rounded-full animate-ping opacity-80"></div>
             )}
          </div>
        </div>

        {/* MOUTH - Tiny shivering 'w' line */}
        <div className="relative h-12 flex items-center justify-center z-10">
            <div className={`
              transition-all duration-500 ease-in-out
              ${isScared 
                ? 'w-8 h-3 border-b-2 border-x-2 border-cyan-400 rounded-b-lg translate-y-0' 
                : 'w-12 h-4 bg-cyan-400 rounded-t-[5px] rounded-b-[20px] translate-y-6 opacity-50'
              }
            `}></div>
        </div>

        {/* Dramatic Blue Fade Overlay - No clip-path used to avoid glitches */}
        <div className={`absolute inset-0 bg-indigo-900/20 pointer-events-none transition-opacity duration-1000 ${isScared ? 'opacity-100' : 'opacity-0'}`}></div>
      </div>

      {/* Control Button */}
      <button 
        onClick={triggerScared}
        disabled={isScared}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-500
          ${isScared 
            ? 'bg-zinc-900 text-cyan-700 border border-cyan-900/20 cursor-not-allowed' 
            : 'bg-cyan-600 hover:bg-cyan-500 active:scale-95 text-zinc-950'
          }`}
      >
        {isScared ? "PROTECTING_DATA" : "SCARE ROBOT"}
      </button>

      <div className="mt-8 text-zinc-600 text-[10px] font-mono tracking-widest uppercase">
        {isScared ? "Anxiety.exe is running..." : "Status: Feeling_Safe"}
      </div>

      <style>{`
        @keyframes tremble {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-2px, 2px); }
          50% { transform: translate(2px, -2px); }
          75% { transform: translate(-2px, -2px); }
        }
      `}</style>
    </div>
  );
};

export default Scared;