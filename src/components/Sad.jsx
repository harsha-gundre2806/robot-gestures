import React, { useState, useEffect } from 'react';

const Sad = () => {
  const [isSad, setIsSad] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Random blink effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, []);

  const triggerSad = () => {
    if (isSad) return;
    setIsSad(true);
    setTimeout(() => setIsSad(false), 8000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container */}
      <div className={`w-80 h-80 bg-gradient-to-br from-zinc-800 to-zinc-950 rounded-[4rem] border-[6px] border-zinc-700/50 shadow-[0_0_60px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center relative transition-all duration-1000 ${isSad ? 'scale-[0.98] translate-y-1' : 'scale-100'}`}>
        
        {/* Eyebrows */}
        <div className="flex justify-between w-60 mb-2 px-4">
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isSad ? 'rotate-[-20deg] -translate-y-4' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isSad ? 'rotate-[20deg] -translate-y-4' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative">
          
          {/* Left Eye */}
          <div className={`bg-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.6)] transition-all duration-500 ease-in-out relative flex items-center justify-center overflow-hidden ${
            isBlinking ? 'h-1 translate-y-6' : 
            isSad ? 'w-16 h-14 rounded-t-[50px] rounded-b-[20px] rotate-[-10deg] opacity-80' : 
            'w-16 h-16 rounded-[40px]'
          }`}>
            {/* Tear Shine Effect - Only active when Sad */}
            <div className={`absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent transition-opacity duration-500 ${isSad ? 'opacity-100 animate-[pulse_2s_infinite]' : 'opacity-0'}`}></div>
          </div>

          {/* Right Eye */}
          <div className={`bg-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.6)] transition-all duration-500 ease-in-out relative flex items-center justify-center overflow-hidden ${
            isBlinking ? 'h-1 translate-y-6' : 
            isSad ? 'w-16 h-14 rounded-t-[50px] rounded-b-[20px] rotate-[10deg] opacity-80' : 
            'w-16 h-16 rounded-[40px]'
          }`}>
            {/* Tear Shine Effect - Only active when Sad */}
            <div className={`absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent transition-opacity duration-500 ${isSad ? 'opacity-100 animate-[pulse_2s_infinite]' : 'opacity-0'}`}></div>
          </div>
        </div>

        {/* MOUTH */}
        <div className="relative h-12 flex items-center justify-center">
            <div className={`
              bg-cyan-400 shadow-[0_10px_30px_rgba(34,211,238,0.5)]
              transition-all duration-700 ease-in-out
              ${isSad 
                ? 'w-10 h-2 rounded-full translate-y-4 opacity-70' 
                : 'w-12 h-4 rounded-b-[20px] rounded-t-[5px] translate-y-6 opacity-50'
              }
            `}></div>
        </div>

        {/* Subtle Blue Glow under eyes */}
        <div className={`absolute bottom-24 w-40 h-10 bg-cyan-500/10 blur-2xl rounded-full transition-opacity duration-1000 ${isSad ? 'opacity-100' : 'opacity-0'}`}></div>

        {/* Glass Reflection */}
        <div className="absolute top-6 left-8 w-24 h-12 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      {/* Control Button */}
      <button 
        onClick={triggerSad}
        disabled={isSad}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-500
          ${isSad 
            ? 'bg-zinc-900 text-cyan-500/20 border border-zinc-800 cursor-not-allowed' 
            : 'bg-cyan-500 hover:bg-cyan-400 hover:shadow-[0_0_50px_rgba(34,211,238,0.4)] active:scale-95 text-zinc-950'
          }`}
      >
        {isSad ? "SYSTEM: EMOTIONAL" : "TRIGGER SADNESS"}
      </button>

      <div className="mt-8 text-zinc-600 text-[10px] font-mono tracking-widest uppercase">
        {isSad ? "Effect: Tear_Glimmer_Active" : "Status: Subtle_Joy_Standby"}
      </div>
    </div>
  );
};

export default Sad;