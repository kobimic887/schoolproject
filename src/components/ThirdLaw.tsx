import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Zap } from 'lucide-react';
import { useAnimationFrame } from '../hooks/useAnimationFrame';

export default function ThirdLaw() {
  const [isRunning, setIsRunning] = useState(false);
  const [hasExploded, setHasExploded] = useState(false);
  
  const [posA, setPosA] = useState(0); // relative to center
  const [posB, setPosB] = useState(0); // relative to center
  const [velA, setVelA] = useState(0);
  const [velB, setVelB] = useState(0);
  
  // Parameters
  const [massA, setMassA] = useState(2); // kg
  const [massB, setMassB] = useState(4); // kg
  const [explosionImpulse, setExplosionImpulse] = useState(20); // N*s

  const PIXELS_PER_METER = 30;

  useAnimationFrame((dt) => {
    setPosA((prev) => prev + velA * dt);
    setPosB((prev) => prev + velB * dt);
  }, isRunning);

  const handleTrigger = () => {
    if (!hasExploded) {
      setVelA(-explosionImpulse / massA);
      setVelB(explosionImpulse / massB);
      setHasExploded(true);
      setIsRunning(true);
    } else {
      setIsRunning(!isRunning);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setHasExploded(false);
    setPosA(0);
    setPosB(0);
    setVelA(0);
    setVelB(0);
  };

  return (
    <div className="flex flex-col md:flex-row h-[600px] border-4 border-pink-500/30 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(236,72,153,0.2)]">
      <div className="w-full md:w-80 bg-slate-900 border-l border-pink-500/30 p-6 flex flex-col gap-6 z-10">
        <div>
          <h2 className="text-2xl font-black text-pink-400 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]">חוק 3: פעולה ותגובה</h2>
          <p className="text-sm text-pink-100/60 mt-2 font-medium">כאשר גוף מפעיל כוח על גוף אחר, הגוף האחר מפעיל כוח שווה ומנוגד על הגוף הראשון.</p>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
            <label className="flex justify-between text-sm font-bold text-blue-300 mb-3">
              <span>מסת חללית א'</span>
              <span className="font-mono bg-slate-950 px-2 py-1 rounded text-blue-400">{massA} kg</span>
            </label>
            <input 
              type="range" 
              min="1" max="10" step="1"
              value={massA}
              onChange={(e) => setMassA(parseFloat(e.target.value))}
              disabled={hasExploded}
              className="w-full accent-blue-400 cursor-pointer"
            />
          </div>

          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
            <label className="flex justify-between text-sm font-bold text-rose-300 mb-3">
              <span>מסת חללית ב'</span>
              <span className="font-mono bg-slate-950 px-2 py-1 rounded text-rose-400">{massB} kg</span>
            </label>
            <input 
              type="range" 
              min="1" max="10" step="1"
              value={massB}
              onChange={(e) => setMassB(parseFloat(e.target.value))}
              disabled={hasExploded}
              className="w-full accent-rose-400 cursor-pointer"
            />
          </div>

          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
            <label className="flex justify-between text-sm font-bold text-amber-300 mb-3">
              <span>עוצמת פיצוץ (דחף)</span>
              <span className="font-mono bg-slate-950 px-2 py-1 rounded text-amber-400">{explosionImpulse} N·s</span>
            </label>
            <input 
              type="range" 
              min="5" max="50" step="5"
              value={explosionImpulse}
              onChange={(e) => setExplosionImpulse(parseFloat(e.target.value))}
              disabled={hasExploded}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-auto">
          <button 
            onClick={handleTrigger}
            className="game-button flex-1 flex items-center justify-center gap-2 bg-pink-600 hover:bg-pink-500 text-white px-4 py-3 rounded-xl font-black text-lg shadow-[0_0_15px_rgba(236,72,153,0.6)]"
          >
            {hasExploded ? (isRunning ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />) : <><Zap size={20} fill="currentColor" /> פוצץ!</>}
          </button>
          <button 
            onClick={handleReset}
            className="game-button flex items-center justify-center gap-2 bg-slate-800 border-2 border-slate-600 hover:border-pink-500 text-pink-400 px-4 py-3 rounded-xl font-bold transition-colors"
            title="אפס"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 stars-bg relative overflow-hidden flex flex-col" dir="ltr">
        <div className="absolute top-6 left-6 right-6 flex justify-between z-10" dir="rtl">
          <div className="bg-slate-900/80 backdrop-blur border border-blue-500/50 rounded-xl p-3 shadow-[0_0_10px_rgba(59,130,246,0.2)] min-w-[120px]">
            <div className="text-xs text-blue-400 font-bold uppercase tracking-wider mb-1">מהירות א'</div>
            <div className="text-3xl font-black font-mono text-white">{Math.abs(velA).toFixed(1)} <span className="text-sm text-blue-500 font-sans">m/s</span></div>
          </div>
          
          <div className="bg-slate-900/80 backdrop-blur border border-amber-500/50 rounded-xl p-3 shadow-[0_0_10px_rgba(245,158,11,0.2)] text-center">
            <div className="text-xs text-amber-400 font-bold uppercase tracking-wider mb-1">תנע כולל (נשמר)</div>
            <div className="text-3xl font-black font-mono text-white">{(massA * velA + massB * velB).toFixed(1)} <span className="text-sm text-amber-500 font-sans">kg·m/s</span></div>
          </div>

          <div className="bg-slate-900/80 backdrop-blur border border-rose-500/50 rounded-xl p-3 shadow-[0_0_10px_rgba(244,63,94,0.2)] min-w-[120px] text-right">
            <div className="text-xs text-rose-400 font-bold uppercase tracking-wider mb-1">מהירות ב'</div>
            <div className="text-3xl font-black font-mono text-white">{Math.abs(velB).toFixed(1)} <span className="text-sm text-rose-500 font-sans">m/s</span></div>
          </div>
        </div>

        <div className="flex-1 relative flex items-center justify-center">
          <div className="absolute bottom-0 w-full h-32 bg-slate-900/80 border-t border-pink-500/30 backdrop-blur-sm">
            <div className="w-full h-full opacity-30" style={{ backgroundImage: 'linear-gradient(90deg, #ec4899 1px, transparent 1px)', backgroundSize: '100px 100%' }}></div>
          </div>
          
          {/* Center Marker */}
          <div className="absolute bottom-32 w-0.5 h-12 bg-pink-500/50 shadow-[0_0_10px_rgba(236,72,153,0.8)]"></div>

          {/* Explosion Effect */}
          {hasExploded && posA > -5 && (
            <div className="absolute bottom-32 w-32 h-32 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 rounded-full blur-xl opacity-50 animate-ping z-0"></div>
          )}

          {/* Object A */}
          <div 
            className="absolute bottom-32 flex items-center justify-center transition-transform duration-75 z-10"
            style={{ 
              transform: `translateX(${posA * PIXELS_PER_METER}px)`,
              right: '50%',
              marginRight: hasExploded ? '0' : '20px',
            }}
          >
            <div 
              className="relative bg-slate-800 rounded-full border-2 border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.5)] flex items-center justify-center"
              style={{ width: `${40 + massA * 4}px`, height: `${40 + massA * 4}px` }}
            >
              <span className="text-blue-300 font-black text-sm">{massA}kg</span>
            </div>
            {hasExploded && posA > -15 && (
              <div className="absolute top-1/2 -translate-y-1/2 right-full flex items-center mr-4 opacity-80">
                <span className="text-sm font-black text-blue-400 whitespace-nowrap mr-2 drop-shadow-[0_0_5px_rgba(59,130,246,0.8)]">{-explosionImpulse}N</span>
                <div className="w-0 h-0 border-y-[6px] border-y-transparent border-r-[12px] border-r-blue-400"></div>
                <div className="h-2 bg-blue-400 w-12 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
              </div>
            )}
          </div>

          {/* Energy Core (before explosion) */}
          {!hasExploded && (
            <div className="absolute bottom-36 w-8 h-8 flex items-center justify-center z-20">
              <div className="w-full h-full bg-amber-400 rounded-full animate-pulse shadow-[0_0_20px_rgba(251,191,36,1)] flex items-center justify-center">
                <Zap size={16} className="text-amber-900" />
              </div>
            </div>
          )}

          {/* Object B */}
          <div 
            className="absolute bottom-32 flex items-center justify-center transition-transform duration-75 z-10"
            style={{ 
              transform: `translateX(${posB * PIXELS_PER_METER}px)`,
              left: '50%',
              marginLeft: hasExploded ? '0' : '20px',
            }}
          >
            <div 
              className="relative bg-slate-800 rounded-full border-2 border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.5)] flex items-center justify-center"
              style={{ width: `${40 + massB * 4}px`, height: `${40 + massB * 4}px` }}
            >
              <span className="text-rose-300 font-black text-sm">{massB}kg</span>
            </div>
            {hasExploded && posB < 15 && (
              <div className="absolute top-1/2 -translate-y-1/2 left-full flex items-center ml-4 opacity-80">
                <div className="h-2 bg-rose-400 w-12 shadow-[0_0_10px_rgba(244,63,94,0.8)]"></div>
                <div className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[12px] border-l-rose-400"></div>
                <span className="text-sm font-black text-rose-400 whitespace-nowrap ml-2 drop-shadow-[0_0_5px_rgba(244,63,94,0.8)]">{explosionImpulse}N</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
