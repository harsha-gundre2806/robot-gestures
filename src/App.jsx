import React, { useState, Suspense } from 'react';
import { 
  Flame, HelpCircle, CloudRain, Music, Sun, Heart, 
  Frown, Ghost, Mic2, Moon, AlertCircle, Brain 
} from 'lucide-react';

// Import your components
import Angry from './components/Angry';
import Confused from './components/Confused';
import Cry from './components/Cry';
import Dance from './components/Dance';
import Happy from './components/Happy';
import Love from './components/Love';
import Sad from './components/Sad';
import Scared from './components/Scared';
import Sing from './components/Sing';
import Sleepy from './components/Sleepy';
import Surprised from './components/Surprised';
import Thinking from './components/Thinking';

const App = () => {
  const [currentMood, setCurrentMood] = useState('happy');

  const moods = [
    { id: 'happy', label: 'Happy', icon: <Sun size={18} />, color: 'hover:bg-yellow-500' },
    { id: 'love', label: 'Love', icon: <Heart size={18} />, color: 'hover:bg-rose-500' },
    { id: 'dance', label: 'Dance', icon: <Music size={18} />, color: 'hover:bg-fuchsia-500' },
    { id: 'sing', label: 'Sing', icon: <Mic2 size={18} />, color: 'hover:bg-cyan-500' },
    { id: 'thinking', label: 'Think', icon: <Brain size={18} />, color: 'hover:bg-blue-400' },
    { id: 'surprised', label: 'Wow!', icon: <AlertCircle size={18} />, color: 'hover:bg-purple-400' },
    { id: 'confused', label: 'Huh?', icon: <HelpCircle size={18} />, color: 'hover:bg-orange-400' },
    { id: 'sleepy', label: 'Sleepy', icon: <Moon size={18} />, color: 'hover:bg-indigo-400' },
    { id: 'scared', label: 'Scared', icon: <Ghost size={18} />, color: 'hover:bg-green-400' },
    { id: 'sad', label: 'Sad', icon: <Frown size={18} />, color: 'hover:bg-blue-600' },
    { id: 'cry', label: 'Cry', icon: <CloudRain size={18} />, color: 'hover:bg-blue-800' },
    { id: 'angry', label: 'Angry', icon: <Flame size={18} />, color: 'hover:bg-red-600' },
  ];

  const renderRobot = () => {
    switch (currentMood) {
      case 'angry': return <Angry />;
      case 'confused': return <Confused />;
      case 'cry': return <Cry />;
      case 'dance': return <Dance />;
      case 'happy': return <Happy />;
      case 'love': return <Love />;
      case 'sad': return <Sad />;
      case 'scared': return <Scared />;
      case 'sing': return <Sing />;
      case 'sleepy': return <Sleepy />;
      case 'surprised': return <Surprised />;
      case 'thinking': return <Thinking />;
      default: return <Happy />;
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col md:flex-row font-sans">
      
      {/* SIDEBAR: Controls */}
      <div className="w-full md:w-80 bg-zinc-900/50 border-b md:border-b-0 md:border-r border-zinc-800 p-6 overflow-y-auto max-h-screen">
        <div className="mb-8">
          <h1 className="text-xl font-black tracking-tighter text-cyan-400">ROBOT_OS v3.0</h1>
          <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest mt-1">Core Emotion Module</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {moods.map((mood) => (
            <button
              key={mood.id}
              onClick={() => setCurrentMood(mood.id)}
              className={`
                flex items-center gap-2 p-3 rounded-xl text-sm font-bold transition-all duration-300
                ${currentMood === mood.id 
                  ? 'bg-white text-black scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
                  : `bg-zinc-800/50 text-zinc-400 ${mood.color} hover:text-white`
                }
              `}
            >
              {mood.icon}
              {mood.label}
            </button>
          ))}
        </div>

        <div className="mt-10 p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/20">
          <p className="text-[10px] text-cyan-500/60 font-mono uppercase mb-2">Diagnostic</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <p className="text-xs text-cyan-200">System Nominal: {currentMood.toUpperCase()}</p>
          </div>
        </div>
      </div>

      {/* MAIN STAGE: The Robot Display */}
      <main className="flex-1 relative flex items-center justify-center p-10 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
        
        {/* Dynamic Entry Animation for the Robot */}
        <div key={currentMood} className="animate-[appear_0.6s_cubic-bezier(0.34,1.56,0.64,1)] relative z-10">
          {renderRobot()}
        </div>
      </main>

      <style>{`
        @keyframes appear {
          0% { opacity: 0; transform: scale(0.8) translateY(20px); filter: blur(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
        }
      `}</style>
    </div>
  );
};

export default App;