import React, { useState, useEffect } from 'react';

const Love = () => {
  const [isInLove, setIsInLove] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Normal blink logic
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      // Don't blink if in love (it breaks the heart gaze)
      if (isInLove) return;
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isInLove]);

  const triggerLove = () => {
    if (isInLove) return;
    setIsInLove(true);
    setTimeout(() => setIsInLove(false), 6000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container */}
      <div className={`w-80 h-80 bg-gradient-to-br transition-all duration-1000 rounded-[64px] border-[6px] flex flex-col items-center justify-center relative 
        ${isInLove 
          ? 'from-zinc-800 to-rose-950 border-rose-500/40 shadow-[0_0_80px_rgba(244,63,94,0.3)] scale-105' 
          : 'from-zinc-800 to-zinc-950 border-zinc-700/50 shadow-[0_0_60px_rgba(0,0,0,0.8)]'
        }`}>
        
        {/* Eyebrows */}
        <div className="flex justify-between w-60 mb-2 px-4">
          <div className={`w-14 h-2.5 transition-all duration-700 rounded-full ${
            isInLove ? 'bg-rose-400 -translate-y-6 rotate-[15deg] opacity-100' : 'bg-cyan-300 rotate-0 translate-y-0 opacity-60'
          }`}></div>
          <div className={`w-14 h-2.5 transition-all duration-700 rounded-full ${
            isInLove ? 'bg-rose-400 -translate-y-6 rotate-[-15deg] opacity-100' : 'bg-cyan-300 rotate-0 translate-y-0 opacity-60'
          }`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative">
          
          {/* Left Eye */}
          <div className={`transition-all duration-500 ease-in-out relative flex items-center justify-center overflow-hidden
            ${isInLove 
              ? 'w-20 h-20 bg-transparent animate-[heartbeat_1.2s_infinite]' 
              : isBlinking 
                ? 'w-16 h-1 bg-cyan-400 rounded-full translate-y-6' 
                : 'w-16 h-16 bg-cyan-400 rounded-[40px] translate-y-0 shadow-[0_0_40px_rgba(34,211,238,0.6)]'
            }`}>
            {isInLove && (
              <svg viewBox="0 0 24 24" className="w-full h-full fill-rose-500 drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
          </div>

          {/* Right Eye */}
          <div className={`transition-all duration-500 ease-in-out relative flex items-center justify-center overflow-hidden
            ${isInLove 
              ? 'w-20 h-20 bg-transparent animate-[heartbeat_1.2s_infinite_0.2s]' 
              : isBlinking 
                ? 'w-16 h-1 bg-cyan-400 rounded-full translate-y-6' 
                : 'w-16 h-16 bg-cyan-400 rounded-[40px] translate-y-0 shadow-[0_0_40px_rgba(34,211,238,0.6)]'
            }`}>
            {isInLove && (
              <svg viewBox="0 0 24 24" className="w-full h-full fill-rose-500 drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
          </div>
        </div>

        {/* MOUTH - Cute Warm Smile */}
        <div className="relative h-12 flex items-center justify-center">
            <div className={`
              transition-all duration-700 ease-in-out
              ${isInLove 
                ? 'w-24 h-10 bg-rose-400 rounded-b-[50px] rounded-t-[10px] translate-y-4 shadow-[0_10px_20px_rgba(244,63,94,0.3)]' 
                : 'bg-cyan-400 w-12 h-4 rounded-t-[5px] rounded-b-[20px] translate-y-6 opacity-50 shadow-[0_0_30px_rgba(34,211,238,0.5)]'
              }
            `}></div>
        </div>

        {/* Glass Reflection */}
        <div className="absolute top-6 left-8 w-24 h-12 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      {/* Control Button */}
      <button 
        onClick={triggerLove}
        disabled={isInLove}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-500
          ${isInLove 
            ? 'bg-zinc-950 text-rose-500 border border-rose-900/30 cursor-not-allowed' 
            : 'bg-rose-600 hover:bg-rose-500 hover:shadow-[0_0_50px_rgba(244,63,94,0.4)] active:scale-95 text-white'
          }`}
      >
        {isInLove ? "HEART_BEAT_EXTREME" : "LOVE MODE"}
      </button>

      {/* Animations */}
      <style>{`
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
};

export default Love;