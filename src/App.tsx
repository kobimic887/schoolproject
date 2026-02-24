import React, { useState } from 'react';
import FirstLaw from './components/FirstLaw';
import SecondLaw from './components/SecondLaw';
import ThirdLaw from './components/ThirdLaw';
import { Rocket, Zap, Orbit, Flame } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-cyan-500/30">
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-8 py-6 shadow-lg shadow-cyan-900/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
            <Orbit className="text-white animate-[spin_10s_linear_infinite]" size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 tracking-tight drop-shadow-sm">
              חוקי ניוטון: המשחק
            </h1>
            <p className="text-cyan-500/80 text-sm mt-1 font-bold tracking-wide">מעבדת חלל אינטראקטיבית</p>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto p-6 md:p-8">
        <div className="flex flex-wrap gap-3 bg-slate-900/50 p-2 rounded-2xl w-fit mb-8 border border-slate-800 shadow-inner">
          {[
            { id: 1, title: "חוק 1: התמדה", icon: <Rocket size={18} />, color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/50" },
            { id: 2, title: "חוק 2: F=ma", icon: <Flame size={18} />, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/50" },
            { id: 3, title: "חוק 3: פעולה ותגובה", icon: <Zap size={18} />, color: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/50" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-black transition-all duration-300 ${
                activeTab === tab.id 
                  ? `${tab.bg} ${tab.color} border ${tab.border} shadow-[0_0_15px_rgba(0,0,0,0.2)] scale-105` 
                  : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800 border border-transparent'
              }`}
            >
              {tab.icon}
              {tab.title}
            </button>
          ))}
        </div>

        <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">
          {activeTab === 1 && <FirstLaw />}
          {activeTab === 2 && <SecondLaw />}
          {activeTab === 3 && <ThirdLaw />}
        </div>
      </main>
    </div>
  );
}
