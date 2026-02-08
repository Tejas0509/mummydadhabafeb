
import React, { useState } from 'react';
import { AppView } from '../types';

interface SubscriptionProps {
  setView: (view: AppView) => void;
}

const Subscription: React.FC<SubscriptionProps> = ({ setView }) => {
  const [selectedMonth] = useState('September 2023');
  const [skippedDates, setSkippedDates] = useState<number[]>([11]);
  
  const toggleSkip = (day: number) => {
    if (day < 1) return;
    setSkippedDates(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  };

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="flex-1 overflow-y-auto pb-32 bg-background-light dark:bg-background-dark">
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md p-4 pb-3 flex items-center justify-between border-b border-gray-100 dark:border-zinc-800">
        <button onClick={() => setView('Home')} className="text-primary size-10 flex items-center justify-center rounded-full hover:bg-primary/10">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">Subscription Management</h2>
        <div className="size-10"></div>
      </div>

      <div className="p-4 space-y-6">
        {/* Active Plan Card */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 shadow-sm border border-orange-100 dark:border-zinc-800">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-primary text-[10px] font-bold uppercase tracking-widest">Active Plan</span>
              <h3 className="text-xl font-bold mt-1">Monthly Lunch Thali</h3>
              <p className="text-zinc-500 text-sm mt-1">Mom-made hygiene • Renews Oct 1st</p>
            </div>
            <div className="w-16 h-16 rounded-xl overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=200" alt="Meal" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="h-[1px] bg-gray-100 dark:bg-zinc-800 w-full mb-4"></div>
          <div className="flex items-center justify-between text-sm">
            <div>
              <p className="text-zinc-400">Delivery Window</p>
              <p className="font-semibold">12:30 PM - 01:30 PM</p>
            </div>
            <button className="px-3 py-1.5 bg-primary/10 text-primary font-bold rounded-lg text-xs">Change</button>
          </div>
        </div>

        {/* Impact Bar */}
        <div className="bg-primary rounded-2xl p-5 flex items-center justify-between text-white shadow-lg">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <span className="material-symbols-outlined">savings</span>
            </div>
            <div>
              <p className="text-xs opacity-90 font-medium">Impact this month</p>
              <p className="text-lg font-bold">4 Meals Saved</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase opacity-80">Credit earned</p>
            <p className="text-xl font-bold">₹480.00</p>
          </div>
        </div>

        {/* Calendar */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Delivery Schedule</h3>
            <div className="flex items-center bg-white dark:bg-zinc-900 rounded-lg p-1 border border-gray-100 dark:border-zinc-800">
              <span className="px-3 text-sm font-bold">{selectedMonth}</span>
            </div>
          </div>
          
          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 shadow-sm border border-orange-100 dark:border-zinc-800">
            <p className="text-xs text-zinc-400 mb-6 text-center italic">Tap a date to skip or pause for office holidays</p>
            
            <div className="grid grid-cols-7 gap-y-4 text-center">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                <span key={d} className="text-[10px] font-bold text-zinc-400">{d}</span>
              ))}
              
              {/* Empty days padding (assuming month starts on Friday) */}
              <div className="h-10"></div><div className="h-10"></div><div className="h-10"></div><div className="h-10"></div>

              {days.map(d => {
                const isSkipped = skippedDates.includes(d);
                const isToday = d === 5;
                const isHoliday = d === 7;
                
                return (
                  <button
                    key={d}
                    onClick={() => toggleSkip(d)}
                    className="flex flex-col items-center justify-center relative group h-10"
                  >
                    <div className={`size-8 rounded-full flex items-center justify-center font-medium text-sm transition-all ${
                      isToday ? 'bg-primary text-white shadow-md font-bold' :
                      isSkipped ? 'border-2 border-dashed border-zinc-200 text-zinc-300' :
                      isHoliday ? 'text-red-500' : 'text-zinc-700 dark:text-zinc-300'
                    }`}>
                      {d}
                    </div>
                    {isHoliday && <div className="absolute bottom-0 size-1 bg-red-500 rounded-full"></div>}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4 pt-6 mt-6 border-t border-gray-50 dark:border-zinc-800 justify-center">
              <div className="flex items-center gap-1.5">
                <div className="size-2 rounded-full bg-primary"></div>
                <span className="text-[10px] font-medium text-zinc-500">Scheduled</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="size-2 rounded-full border border-zinc-400 border-dashed"></div>
                <span className="text-[10px] font-medium text-zinc-500">Skipped</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="size-2 rounded-full bg-red-500"></div>
                <span className="text-[10px] font-medium text-zinc-500">Holiday</span>
              </div>
            </div>
          </div>
        </section>

        {/* Update Button */}
        <div className="pt-4">
          <button className="w-full bg-primary text-white h-14 rounded-2xl font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transform active:scale-[0.98] transition-all">
            <span className="material-symbols-outlined">save</span>
            Update Schedule
          </button>
          <p className="text-center text-[10px] text-zinc-400 mt-4 uppercase tracking-widest font-bold">
            Changes take effect from tomorrow's delivery
          </p>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
