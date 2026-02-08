
import React, { useState, useEffect } from 'react';
import { AppView } from '../types';

interface TrackOrderProps {
  setView: (view: AppView) => void;
}

const TrackOrder: React.FC<TrackOrderProps> = ({ setView }) => {
  const [progress, setProgress] = useState(40);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => (p < 95 ? p + 0.5 : p));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-zinc-950">
      {/* Map Background Simulation */}
      <div className="relative h-[60%] w-full bg-[#e5eadd]">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-80" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800")' }}
        >
          {/* Animated Route Line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path d="M100 450 Q 150 350, 300 250" fill="none" stroke="#B91C1C" strokeWidth="4" strokeDasharray="8 4" className="opacity-40" />
          </svg>

          {/* Delivery Marker */}
          <div 
            className="absolute transition-all duration-1000 ease-linear"
            style={{ 
              top: `${450 - (progress * 2)}px`, 
              left: `${100 + (progress * 2)}px` 
            }}
          >
            <div className="size-10 bg-primary rounded-full flex items-center justify-center shadow-xl ring-4 ring-white animate-bounce">
              <span className="material-symbols-outlined text-white text-2xl">moped</span>
            </div>
          </div>

          <div className="absolute top-[220px] right-[80px] flex flex-col items-center">
            <div className="size-8 rounded-full bg-white shadow-lg ring-2 ring-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-xl">home</span>
            </div>
            <div className="mt-1 bg-white/90 px-2 py-0.5 rounded text-[10px] font-bold shadow-sm">Work</div>
          </div>
        </div>

        <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-white/90 to-transparent flex items-center justify-between">
          <button onClick={() => setView('Home')} className="size-10 rounded-full bg-white shadow-md flex items-center justify-center">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="text-center">
            <h2 className="text-xs font-bold uppercase tracking-widest">Order #MOM-8291</h2>
            <p className="text-[10px] text-primary font-bold">LIVE TRACKING</p>
          </div>
          <div className="size-10"></div>
        </div>
      </div>

      {/* Pull-up Card */}
      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-t-[32px] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] -mt-8 relative z-10 px-6 pt-2 overflow-y-auto">
        <div className="flex justify-center py-3">
          <div className="h-1.5 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800"></div>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl font-bold">Arriving in 12 mins</h1>
          <p className="text-zinc-500 font-medium">Mom is finishing up the packing!</p>
        </div>

        <div className="space-y-8 relative">
          <div className="flex gap-4 items-start">
            <div className="flex flex-col items-center relative">
              <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center z-10">
                <span className="material-symbols-outlined text-xl">check_circle</span>
              </div>
              <div className="absolute top-8 w-0.5 h-12 bg-primary"></div>
            </div>
            <div>
              <p className="font-bold">Mom is packing your meal</p>
              <p className="text-xs text-zinc-500">Everything is being prepared with love</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex flex-col items-center relative">
              <div className="size-8 rounded-full bg-primary text-white flex items-center justify-center z-10 animate-pulse">
                <span className="material-symbols-outlined text-xl">moped</span>
              </div>
              <div className="absolute top-8 w-0.5 h-12 bg-zinc-100 dark:bg-zinc-800"></div>
            </div>
            <div>
              <p className="font-bold">Out for delivery</p>
              <p className="text-xs text-zinc-500">Rajesh is picking up your warm meal</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="size-8 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-400 flex items-center justify-center z-10">
              <span className="material-symbols-outlined text-xl">home</span>
            </div>
            <div>
              <p className="font-bold text-zinc-400">Delivered</p>
              <p className="text-xs text-zinc-400">Estimated 12:45 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-full bg-zinc-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200")' }}></div>
            <div>
              <p className="font-bold">Rajesh Kumar</p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-primary text-xs">star</span>
                <span className="text-xs font-bold text-zinc-500">4.9 • Delivery Partner</span>
              </div>
            </div>
          </div>
          <button className="size-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined">call</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
