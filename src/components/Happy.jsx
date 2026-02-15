import React, { useState, useEffect } from 'react';

const Happy = () => {
  const [isHappy, setIsHappy] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Simple blink logic
  useEffect(() => {
    if (isHappy) return;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000);
    return () => clearInterval(blinkInterval);
  }, [isHappy]);

  const triggerHappy = () => {
    if (isHappy) return;
    setIsHappy(true);
    setTimeout(() => setIsHappy(false), 5000); // 5 seconds of joy
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      
      {/* Robot Head - Smooth and Simple */}
      <div className={`w-72 h-72 md:w-80 md:h-80 bg-gradient-to-br from-zinc-800 to-zinc-950 rounded-[4rem] border-[6px] border-zinc-700/50 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center relative transition-all duration-700 ease-out 
        ${isHappy ? 'scale-105 border-cyan-400/30' : 'scale-100'}`}>
        
        {/* Eyebrows - Gentle lift */}
        <div className="flex justify-between w-52 md:w-56 mb-4 px-2">
          <div className={`w-12 h-2.5 bg-cyan-300 rounded-full transition-all duration-500 ${
            isHappy ? '-translate-y-10 rotate-[-15deg]' : 'opacity-40'
          }`}></div>
          <div className={`w-12 h-2.5 bg-cyan-300 rounded-full transition-all duration-500 ${
            isHappy ? '-translate-y-10 rotate-[15deg]' : 'opacity-40'
          }`}></div>
        </div>

        {/* Eyes - Soft Rounding */}
        <div className="flex justify-between w-44 md:w-52 mb-8 relative">
          <div className={`bg-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all duration-500 ease-in-out ${
            isBlinking ? 'h-1 translate-y-6 w-14' : 
            isHappy ? 'w-16 h-12 rounded-t-[60px] rounded-b-[20px] translate-y-2' : 
            'w-14 h-14 rounded-[35px]'
          }`}></div>

          <div className={`bg-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all duration-500 ease-in-out ${
            isBlinking ? 'h-1 translate-y-6 w-14' : 
            isHappy ? 'w-16 h-12 rounded-t-[60px] rounded-b-[20px] translate-y-2' : 
            'w-14 h-14 rounded-[35px]'
          }`}></div>

          {/* Very soft blush */}
          <div className={`absolute -bottom-8 -left-2 w-10 h-5 bg-rose-500/20 blur-lg rounded-full transition-opacity duration-700 ${isHappy ? 'opacity-100' : 'opacity-0'}`}></div>
          <div className={`absolute -bottom-8 -right-2 w-10 h-5 bg-rose-500/20 blur-lg rounded-full transition-opacity duration-700 ${isHappy ? 'opacity-100' : 'opacity-0'}`}></div>
        </div>

        {/* MOUTH - The Heart of the Cute Face */}
        <div className="relative h-10 flex items-center justify-center">
            <div className={`
              bg-cyan-400 shadow-[0_5px_20px_rgba(34,211,238,0.4)]
              transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]
              ${isHappy 
                ? 'w-32 h-12 rounded-t-[10px] rounded-b-[60px] translate-y-2' 
                : 'w-10 h-3 rounded-b-[15px] rounded-t-[3px] translate-y-4 opacity-40' 
              }
            `}></div>
        </div>

        {/* Subtle Light Reflection */}
        <div className="absolute top-6 left-8 w-20 h-10 bg-white/5 rounded-full -rotate-12 blur-2xl pointer-events-none"></div>
      </div>

      {/* Control Button - Clean and Minimal */}
      <button 
        onClick={triggerHappy}
        className={`mt-16 px-12 py-3.5 rounded-2xl font-bold tracking-widest transition-all duration-300
          ${isHappy 
            ? 'bg-zinc-900 text-cyan-800 cursor-default' 
            : 'bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-zinc-950 shadow-lg'
          }`}
      >
        {isHappy ? "SO HAPPY!" : "SMILE"}
      </button>

    </div>
  );
};

export default Happy;