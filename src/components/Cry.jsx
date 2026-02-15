import React, { useState, useEffect } from 'react';

const Cry = () => {
  const [isCrying, setIsCrying] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 2000);
    return () => clearInterval(blinkInterval);
  }, []);

  const triggerCrying = () => {
    if (isCrying) return;
    setIsCrying(true);
    setTimeout(() => setIsCrying(false), 8000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head Container - Darkens slightly when crying */}
      <div className={`w-80 h-80 bg-gradient-to-br transition-all duration-1000 rounded-[4rem] border-[6px] shadow-[0_0_60px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center relative 
        ${isCrying 
          ? 'from-zinc-900 to-black border-cyan-900/50 scale-[0.97]' 
          : 'from-zinc-800 to-zinc-950 border-zinc-700/50 scale-100'
        }`}>
        
        {/* Eyebrows - Quiver effect when crying */}
        <div className={`flex justify-between w-60 mb-2 px-4 ${isCrying ? 'animate-[bounce_3s_infinite]' : ''}`}>
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-700 ease-out ${
            isCrying ? 'rotate-[-22deg] -translate-y-5 opacity-100 shadow-[0_0_10px_rgba(165,243,252,0.5)]' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
          <div className={`w-14 h-2.5 bg-cyan-300 rounded-full transition-all duration-700 ease-out ${
            isCrying ? 'rotate-[22deg] -translate-y-5 opacity-100 shadow-[0_0_10px_rgba(165,243,252,0.5)]' : 'rotate-0 translate-y-0 opacity-60'
          }`}></div>
        </div>

        {/* Eyes Container */}
        <div className="flex justify-between w-56 mb-6 relative">
          
          {/* Left Eye - "Watery" distortion added */}
          <div className={`bg-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.6)] transition-all duration-500 relative flex items-center justify-center overflow-hidden ${
            isBlinking ? 'h-1 translate-y-6' : 
            isCrying ? 'w-16 h-14 rounded-t-[50px] rounded-b-[20px] rotate-[-12deg] animate-watery shadow-[0_0_50px_rgba(34,211,238,0.8)]' : 
            'w-16 h-16 rounded-[40px]'
          }`}>
            <div className={`absolute inset-0 bg-gradient-to-tr from-white/10 via-white/40 to-transparent transition-opacity duration-500 ${isCrying ? 'opacity-100 animate-pulse' : 'opacity-0'}`}></div>
          </div>

          {/* Right Eye */}
          <div className={`bg-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.6)] transition-all duration-500 relative flex items-center justify-center overflow-hidden ${
            isBlinking ? 'h-1 translate-y-6' : 
            isCrying ? 'w-16 h-14 rounded-t-[50px] rounded-b-[20px] rotate-[12deg] animate-watery shadow-[0_0_50px_rgba(34,211,238,0.8)]' : 
            'w-16 h-16 rounded-[40px]'
          }`}>
            <div className={`absolute inset-0 bg-gradient-to-tr from-white/10 via-white/40 to-transparent transition-opacity duration-500 ${isCrying ? 'opacity-100 animate-pulse' : 'opacity-0'}`}></div>
          </div>

          {/* REALISTIC STREAMING TEARS */}
          {isCrying && (
            <div className="absolute inset-0 pointer-events-none">
              {/* Left Tear Path & Drop */}
              <div className="absolute top-10 left-6 w-1 bg-gradient-to-b from-cyan-400/40 to-transparent h-20 rounded-full animate-stream opacity-50"></div>
              <div className="absolute top-10 left-[22px] w-3 h-5 bg-cyan-100/80 rounded-full blur-[1px] shadow-[0_0_15px_cyan] animate-tear-pro"></div>
              
              {/* Right Tear Path & Drop */}
              <div className="absolute top-10 right-6 w-1 bg-gradient-to-b from-cyan-400/40 to-transparent h-20 rounded-full animate-stream delay-1000 opacity-50"></div>
              <div className="absolute top-10 right-[22px] w-3 h-5 bg-cyan-100/80 rounded-full blur-[1px] shadow-[0_0_15px_cyan] animate-tear-pro delay-1000"></div>
            </div>
          )}
        </div>

        {/* MOUTH - Pouty/Trembling */}
        <div className="relative h-12 flex items-center justify-center">
            <div className={`
              bg-cyan-400 shadow-[0_10px_30px_rgba(34,211,238,0.4)]
              transition-all duration-700 ease-in-out
              ${isCrying 
                ? 'w-10 h-1.5 rounded-full translate-y-4 opacity-80 animate-[pulse_1s_infinite]' 
                : 'w-12 h-4 rounded-b-[20px] rounded-t-[5px] translate-y-6 opacity-50'
              }
            `}></div>
        </div>

        <div className="absolute top-6 left-8 w-24 h-12 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      <button 
        onClick={triggerCrying}
        disabled={isCrying}
        className={`mt-16 px-14 py-4 rounded-[20px] font-black tracking-[0.3em] transition-all duration-500
          ${isCrying 
            ? 'bg-zinc-900 text-cyan-600/50 border border-zinc-800 cursor-not-allowed scale-95' 
            : 'bg-cyan-600 hover:bg-cyan-500 hover:shadow-[0_0_50px_rgba(34,211,238,0.5)] active:scale-95 text-zinc-950'
          }`}
      >
        {isCrying ? "RECOVERING..." : "EMOTIONAL IMPACT"}
      </button>

      <style>{`
        @keyframes tear-pro {
          0% { transform: translateY(0) scaleX(0.8); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(120px) scaleX(0.4); opacity: 0; }
        }
        @keyframes stream {
          0% { height: 0; opacity: 0; }
          20% { opacity: 0.5; }
          100% { height: 100px; opacity: 0; }
        }
        @keyframes watery {
          0%, 100% { transform: rotate(-12deg) scale(1); }
          50% { transform: rotate(-12deg) scale(1.03) skewX(2deg); }
        }
        .animate-tear-pro { animation: tear-pro 2.5s ease-in infinite; }
        .animate-stream { animation: stream 2.5s ease-in infinite; }
        .animate-watery { animation: watery 2s ease-in-out infinite; }
        .delay-1000 { animation-delay: 1.2s; }
      `}</style>
    </div>
  );
};

export default Cry;