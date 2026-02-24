import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Rocket, Flame } from 'lucide-react';
import { useAnimationFrame } from '../hooks/useAnimationFrame';

export default function SecondLaw() {
  const [isRunning, setIsRunning] = useState(false);
  const [position, setPosition] = useState(0); // meters
  const [velocity, setVelocity] = useState(0); // m/s
  
  // Parameters
  const [mass, setMass] = useState(2); // kg
  const [force, setForce] = useState(10); // N

  const PIXELS_PER_METER = 20;

  useAnimationFrame((dt) => {
    const acceleration = force / mass;
    
    setVelocity((prevVel) => prevVel + acceleration * dt);
    setPosition((prevPos) => {
      const newPos = prevPos + velocity * dt + 0.5 * acceleration * dt * dt;
      if (newPos > 40) {
        setIsRunning(false);
        return 40;
      }
      return newPos;
    });
  }, isRunning);

  const handleReset = () => {
    setIsRunning(false);
    setPosition(0);
    setVelocity(0);
  };

  return (
    <div className="flex flex-col md:flex-row h-[600px] border-4 border-purple-500/30 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.2)]">
      <div className="w-full md:w-80 bg-slate-900 border-l border-purple-500/30 p-6 flex flex-col gap-6 z-10">
        <div>
          <h2 className="text-2xl font-black text-purple-400 drop-shadow-[0_0_8px_rgba(192,132,252,0.8)]">חוק 2: F = ma</h2>
          <p className="text-sm text-purple-100/60 mt-2 font-medium">תאוצה של גוף נמצאת ביחס ישר לכוח המופעל עליו וביחס הפוך למסתו.</p>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
            <label className="flex justify-between text-sm font-bold text-purple-300 mb-3">
              <span>כוח מנוע (F)</span>
              <span className="font-mono bg-slate-950 px-2 py-1 rounded text-purple-400">{force} N</span>
            </label>
            <input 
              type="range" 
              min="0" max="50" step="1"
              value={force}
              onChange={(e) => setForce(parseFloat(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>

          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
            <label className="flex justify-between text-sm font-bold text-purple-300 mb-3">
              <span>מסת החללית (m)</span>
              <span className="font-mono bg-slate-950 px-2 py-1 rounded text-purple-400">{mass} kg</span>
            </label>
            <input 
              type="range" 
              min="1" max="20" step="1"
              value={mass}
              onChange={(e) => setMass(parseFloat(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-auto">
          <button 
            onClick={() => setIsRunning(!isRunning)}
            className="game-button flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-4 py-3 rounded-xl font-black text-lg shadow-[0_0_15px_rgba(168,85,247,0.6)]"
          >
            {isRunning ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            {isRunning ? 'השהה' : 'הפעל מנועים!'}
          </button>
          <button 
            onClick={handleReset}
            className="game-button flex items-center justify-center gap-2 bg-slate-800 border-2 border-slate-600 hover:border-purple-500 text-purple-400 px-4 py-3 rounded-xl font-bold transition-colors"
            title="אפס"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 stars-bg relative overflow-hidden flex flex-col" dir="ltr">
        <div className="absolute top-6 left-6 flex gap-4 z-10" dir="rtl">
          <div className="bg-slate-900/80 backdrop-blur border border-purple-500/50 rounded-xl p-3 shadow-[0_0_10px_rgba(168,85,247,0.2)] min-w-[120px]">
            <div className="text-xs text-purple-400 font-bold uppercase tracking-wider mb-1">תאוצה (a)</div>
            <div className="text-3xl font-black font-mono text-white">{(force / mass).toFixed(1)} <span className="text-sm text-purple-500 font-sans">m/s²</span></div>
          </div>
          <div className="bg-slate-900/80 backdrop-blur border border-cyan-500/50 rounded-xl p-3 shadow-[0_0_10px_rgba(6,182,212,0.2)] min-w-[120px]">
            <div className="text-xs text-cyan-400 font-bold uppercase tracking-wider mb-1">מהירות (v)</div>
            <div className="text-3xl font-black font-mono text-white">{velocity.toFixed(1)} <span className="text-sm text-cyan-500 font-sans">m/s</span></div>
          </div>
        </div>

        <div className="flex-1 relative">
          <div className="absolute bottom-0 w-full h-32 bg-slate-900/80 border-t border-purple-500/30 backdrop-blur-sm">
            <div className="w-full h-full opacity-30" style={{ backgroundImage: 'linear-gradient(90deg, #a855f7 1px, transparent 1px)', backgroundSize: '100px 100%' }}></div>
          </div>
          
          <div 
            className="absolute bottom-32 flex items-center justify-center transition-transform duration-75"
            style={{ 
              transform: `translateX(${position * PIXELS_PER_METER}px)`,
              left: '5%',
            }}
          >
            {/* Engine Flame */}
            {force > 0 && isRunning && (
              <div className="absolute right-[80%] flex items-center justify-end" style={{ width: `${force * 3}px` }}>
                <div className="h-8 bg-gradient-to-l from-orange-500 via-yellow-400 to-transparent w-full rounded-full blur-[2px] animate-pulse flex items-center justify-end pr-2">
                  <Flame className="text-white animate-bounce" size={20} />
                </div>
              </div>
            )}

            <div 
              className="relative bg-slate-800 rounded-2xl border-2 border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.5)] flex items-center justify-center z-10 transition-all"
              style={{ 
                width: `${50 + mass * 3}px`,
                height: `${50 + mass * 3}px`
              }}
            >
              <Rocket className="text-purple-400 rotate-45" size={32 + mass} />
              <span className="absolute -top-6 text-purple-300 font-bold font-mono text-sm bg-slate-900 px-2 rounded border border-purple-500/50">{mass}kg</span>
            </div>
            
            {/* Force Vector Arrow */}
            {force > 0 && (
              <div className="absolute top-1/2 -translate-y-1/2 left-full flex items-center ml-4 z-20">
                <div className="h-2 bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]" style={{ width: `${force * 3}px`, minWidth: '20px' }}></div>
                <div className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[12px] border-l-orange-500"></div>
                <span className="absolute left-full ml-2 text-sm font-black text-orange-400 whitespace-nowrap drop-shadow-[0_0_5px_rgba(249,115,22,0.8)]">{force}N</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
