import React, { useState, useEffect } from 'react';

const Sing = () => {
  const [isSinging, setIsSinging] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Random blink effect for realism (stops when singing)
  useEffect(() => {
    if (isSinging) return;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isSinging]);

  const triggerSinging = () => {
    if (isSinging) return;
    setIsSinging(true);
    setTimeout(() => setIsSinging(false), 8000); // Sings for 8 seconds
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container - Swaying added to your existing UI */}
      <div className={`w-80 h-80 bg-gradient-to-br from-zinc-800 to-zinc-950 rounded-[4rem] border-[6px] border-zinc-700/50 shadow-[0_0_60px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center relative transition-all duration-1000 
        ${isSinging ? 'scale-105 border-cyan-400/40 animate-[sway_2s_infinite_ease-in-out]' : 'scale-100'}`}>
        
        {/* Eyebrows - Lifting high with your cubic-bezier transition */}
        <div className="flex justify-between w-60 mb-2 px-4">
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isSinging ? '-translate-y-12 rotate-[-10deg] opacity-100' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isSinging ? '-translate-y-12 rotate-[10deg] opacity-100' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative">
          {/* Left Eye - Arching Upwards for Singing */}
          <div className={`bg-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.6)] transition-all duration-500 ease-in-out ${
            isBlinking ? 'h-1 translate-y-6' : 
            isSinging ? 'w-18 h-10 rounded-t-[60px] rounded-b-[20px] translate-y-2 scale-110' : 
            'w-16 h-16 rounded-[40px]'
          }`}></div>

          {/* Right Eye */}
          <div className={`bg-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.6)] transition-all duration-500 ease-in-out ${
            isBlinking ? 'h-1 translate-y-6' : 
            isSinging ? 'w-18 h-10 rounded-t-[60px] rounded-b-[20px] translate-y-2 scale-110' : 
            'w-16 h-16 rounded-[40px]'
          }`}></div>

          {/* Blushes - Subtle glow when singing */}
          <div className={`absolute -bottom-8 -left-2 w-10 h-5 bg-rose-500/30 blur-lg rounded-full transition-all duration-1000 ${isSinging ? 'opacity-100 scale-125' : 'opacity-0 scale-50'}`}></div>
          <div className={`absolute -bottom-8 -right-2 w-10 h-5 bg-rose-500/30 blur-lg rounded-full transition-all duration-1000 ${isSinging ? 'opacity-100 scale-125' : 'opacity-0 scale-50'}`}></div>
        </div>

        {/* MOUTH - Morphing from tiny smile to pulsing singing 'O' */}
        <div className="relative h-12 flex items-center justify-center">
            <div className={`
              bg-cyan-400 shadow-[0_10px_40px_rgba(34,211,238,0.6)]
              transition-all duration-700 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]
              ${isSinging 
                ? 'w-14 h-16 rounded-[100px] translate-y-2 animate-[vocalize_0.8s_infinite]' 
                : 'w-12 h-4 rounded-b-[20px] rounded-t-[5px] translate-y-6 opacity-50'
              }
            `}></div>
        </div>

        {/* Floating Music Notes */}
        {isSinging && (
          <>
            <div className="absolute top-8 right-6 text-cyan-300 animate-bounce text-2xl opacity-80">♪</div>
            <div className="absolute bottom-24 left-6 text-cyan-300 animate-bounce [animation-delay:0.3s] text-xl opacity-80">♫</div>
          </>
        )}

        {/* Glass Reflection */}
        <div className="absolute top-6 left-8 w-24 h-12 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      {/* Control Button */}
      <button 
        onClick={triggerSinging}
        disabled={isSinging}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-500
          ${isSinging 
            ? 'bg-zinc-900 text-cyan-500/30 border border-zinc-800 cursor-wait' 
            : 'bg-cyan-500 hover:bg-cyan-400 hover:shadow-[0_0_50px_rgba(34,211,238,0.4)] hover:-translate-y-2 active:scale-95 text-zinc-950'
          }`}
      >
        {isSinging ? "MIC_ACTIVE" : "SING A SONG"}
      </button>

      <div className="mt-8 text-zinc-600 text-[10px] font-mono tracking-widest uppercase">
        {isSinging ? "Output: 44.1kHz_Melody_Stream" : "Status: Ready_For_Vocals"}
      </div>

      {/* Internal Styles for Animations */}
      <style>{`
        @keyframes sway {
          0%, 100% { transform: rotate(-3deg) translateX(-5px); }
          50% { transform: rotate(3deg) translateX(5px); }
        }
        @keyframes vocalize {
          0%, 100% { transform: scale(1) translateY(8px); }
          50% { transform: scale(1.15) translateY(8px); }
        }
      `}</style>
    </div>
  );
};

export default Sing;