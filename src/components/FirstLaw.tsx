import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Rocket } from 'lucide-react';
import { useAnimationFrame } from '../hooks/useAnimationFrame';

export default function FirstLaw() {
  const [isRunning, setIsRunning] = useState(false);
  const [position, setPosition] = useState(0); // meters
  const [velocity, setVelocity] = useState(0); // m/s
  
  // Parameters
  const [initialVelocity, setInitialVelocity] = useState(5);
  const [friction, setFriction] = useState(0); // 0 = Space, 0.1 = Atmosphere, 0.5 = Nebula

  const PIXELS_PER_METER = 50;
  const GRAVITY = 9.81;

  useAnimationFrame((dt) => {
    setPosition((prevPos) => {
      let newPos = prevPos + velocity * dt;
      if (newPos > 15) { // Wrap around
        newPos = -2;
      }
      return newPos;
    });

    setVelocity((prevVel) => {
      if (prevVel === 0) return 0;
      
      const sign = prevVel > 0 ? 1 : -1;
      const acceleration = -sign * friction * GRAVITY;
      let newVel = prevVel + acceleration * dt;
      
      // Stop if velocity crosses 0
      if ((prevVel > 0 && newVel < 0) || (prevVel < 0 && newVel > 0)) {
        newVel = 0;
        setIsRunning(false);
      }
      return newVel;
    });
  }, isRunning);

  const handleStart = () => {
    if (velocity === 0 && position === 0) {
      setVelocity(initialVelocity);
    }
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setPosition(0);
    setVelocity(0);
  };

  return (
    <div className="flex flex-col md:flex-row h-[600px] border-4 border-cyan-500/30 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.2)]">
      {/* Controls Sidebar */}
      <div className="w-full md:w-80 bg-slate-900 border-l border-cyan-500/30 p-6 flex flex-col gap-6 z-10">
        <div>
          <h2 className="text-2xl font-black text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">חוק 1: התמדה</h2>
          <p className="text-sm text-cyan-100/60 mt-2 font-medium">גוף יתמיד במצבו (מנוחה או תנועה במהירות קבועה) כל עוד לא פועל עליו כוח חיצוני.</p>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
            <label className="flex justify-between text-sm font-bold text-cyan-300 mb-3">
              <span>דחיפה התחלתית (מהירות)</span>
              <span className="font-mono bg-slate-950 px-2 py-1 rounded text-cyan-400">{initialVelocity} m/s</span>
            </label>
            <input 
              type="range" 
              min="1" max="10" step="0.5"
              value={initialVelocity}
              onChange={(e) => setInitialVelocity(parseFloat(e.target.value))}
              disabled={isRunning || position > 0}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
            <label className="flex justify-between text-sm font-bold text-cyan-300 mb-3">
              <span>התנגדות סביבה (חיכוך)</span>
              <span className="font-mono bg-slate-950 px-2 py-1 rounded text-cyan-400">
                {friction === 0 ? 'חלל ריק' : friction === 0.1 ? 'אטמוספרה' : 'ערפילית סמיכה'}
              </span>
            </label>
            <input 
              type="range" 
              min="0" max="0.5" step="0.1"
              value={friction}
              onChange={(e) => setFriction(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-auto">
          <button 
            onClick={isRunning ? () => setIsRunning(false) : handleStart}
            className="game-button flex-1 flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-3 rounded-xl font-black text-lg shadow-[0_0_15px_rgba(6,182,212,0.6)]"
          >
            {isRunning ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            {isRunning ? 'השהה' : 'שגר!'}
          </button>
          <button 
            onClick={handleReset}
            className="game-button flex items-center justify-center gap-2 bg-slate-800 border-2 border-slate-600 hover:border-cyan-500 text-cyan-400 px-4 py-3 rounded-xl font-bold transition-colors"
            title="אפס"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      {/* Simulation Area */}
      <div className="flex-1 stars-bg relative overflow-hidden flex flex-col" dir="ltr">
        {/* Readouts */}
        <div className="absolute top-6 left-6 flex gap-4 z-10" dir="rtl">
          <div className="bg-slate-900/80 backdrop-blur border border-cyan-500/50 rounded-xl p-3 shadow-[0_0_10px_rgba(6,182,212,0.2)] min-w-[120px]">
            <div className="text-xs text-cyan-400 font-bold uppercase tracking-wider mb-1">מהירות נוכחית</div>
            <div className="text-3xl font-black font-mono text-white">{velocity.toFixed(1)} <span className="text-sm text-cyan-500 font-sans">m/s</span></div>
          </div>
          <div className="bg-slate-900/80 backdrop-blur border border-pink-500/50 rounded-xl p-3 shadow-[0_0_10px_rgba(236,72,153,0.2)] min-w-[120px]">
            <div className="text-xs text-pink-400 font-bold uppercase tracking-wider mb-1">כוח התנגדות</div>
            <div className="text-3xl font-black font-mono text-white">{(friction > 0 && velocity > 0 ? friction * GRAVITY : 0).toFixed(1)} <span className="text-sm text-pink-500 font-sans">m/s²</span></div>
          </div>
        </div>

        {/* Canvas / Scene */}
        <div className="flex-1 relative">
          {/* Ground/Grid */}
          <div className="absolute bottom-0 w-full h-32 bg-slate-900/80 border-t border-cyan-500/30 backdrop-blur-sm">
            <div className="w-full h-full opacity-30" style={{ backgroundImage: 'linear-gradient(90deg, #06b6d4 1px, transparent 1px)', backgroundSize: '50px 100%' }}></div>
          </div>
          
          {/* Object (Spaceship) */}
          <div 
            className="absolute bottom-32 flex items-center justify-center transition-transform duration-75"
            style={{ 
              transform: `translateX(${position * PIXELS_PER_METER}px)`,
              left: '10%'
            }}
          >
            {/* Trail */}
            {velocity > 0 && (
              <div className="absolute right-full top-1/2 -translate-y-1/2 h-4 bg-gradient-to-l from-cyan-400 to-transparent blur-sm rounded-full" style={{ width: `${velocity * 15}px`, opacity: velocity / 10 }}></div>
            )}

            <div className="relative w-16 h-16 bg-slate-800 rounded-2xl border-2 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.5)] flex items-center justify-center z-10">
              <Rocket className="text-cyan-400 rotate-45" size={32} />
              <span className="absolute -top-6 text-cyan-300 font-bold font-mono text-sm bg-slate-900 px-2 rounded border border-cyan-500/50">1kg</span>
            </div>
            
            {/* Friction Vector Arrow */}
            {friction > 0 && velocity > 0 && (
              <div className="absolute top-1/2 -translate-y-1/2 right-full flex items-center mr-4 z-20">
                <span className="absolute right-full mr-2 text-sm font-black text-pink-500 whitespace-nowrap drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">גרר</span>
                <div className="w-0 h-0 border-y-[6px] border-y-transparent border-r-[12px] border-r-pink-500"></div>
                <div className="h-2 bg-pink-500 w-12 shadow-[0_0_10px_rgba(236,72,153,0.8)]"></div>
              </div>
            )}
            
            {/* Velocity Vector Arrow */}
            {velocity > 0 && (
              <div className="absolute top-1/2 -translate-y-1/2 left-full flex items-center ml-4 z-20">
                <div className="h-2 bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]" style={{ width: `${velocity * 8}px`, minWidth: '20px' }}></div>
                <div className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[12px] border-l-cyan-400"></div>
                <span className="absolute left-full ml-2 text-sm font-black text-cyan-400 whitespace-nowrap drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">v</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
