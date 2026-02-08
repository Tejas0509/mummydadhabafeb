
import React from 'react';
import { AppView } from '../types';

interface BottomNavProps {
  activeView: AppView;
  setView: (view: AppView) => void;
  cartCount: number;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setView, cartCount }) => {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 dark:bg-zinc-950/95 ios-blur border-t border-orange-50 dark:border-zinc-800 px-6 pt-3 pb-8 z-[100] flex items-center justify-between shadow-lg">
      <button 
        onClick={() => setView('Home')}
        className={`flex flex-col items-center gap-1 ${activeView === 'Home' ? 'text-primary' : 'text-zinc-400'}`}
      >
        <span className={`material-symbols-outlined text-2xl ${activeView === 'Home' ? 'fill-1' : ''}`}>restaurant_menu</span>
        <span className="text-[10px] font-bold">Menu</span>
      </button>

      <button 
        onClick={() => setView('Subscription')}
        className={`flex flex-col items-center gap-1 ${activeView === 'Subscription' ? 'text-primary' : 'text-zinc-400'}`}
      >
        <span className={`material-symbols-outlined text-2xl ${activeView === 'Subscription' ? 'fill-1' : ''}`}>event_repeat</span>
        <span className="text-[10px] font-bold">Schedule</span>
      </button>

      <div className="relative">
        <button className="bg-primary -mt-10 h-14 w-14 rounded-full flex items-center justify-center shadow-xl shadow-primary/40 border-[4px] border-white dark:border-zinc-950 transform active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-white text-2xl">shopping_basket</span>
        </button>
        {cartCount > 0 && (
          <div className="absolute -top-10 -right-1 bg-accent text-white text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center border-2 border-white">
            {cartCount}
          </div>
        )}
      </div>

      <button 
        onClick={() => setView('Orders')}
        className={`flex flex-col items-center gap-1 ${activeView === 'Orders' ? 'text-primary' : 'text-zinc-400'}`}
      >
        <span className={`material-symbols-outlined text-2xl ${activeView === 'Orders' ? 'fill-1' : ''}`}>history_edu</span>
        <span className="text-[10px] font-bold">History</span>
      </button>

      <button 
        onClick={() => setView('Profile')}
        className={`flex flex-col items-center gap-1 ${activeView === 'Profile' ? 'text-primary' : 'text-zinc-400'}`}
      >
        <span className={`material-symbols-outlined text-2xl ${activeView === 'Profile' ? 'fill-1' : ''}`}>person</span>
        <span className="text-[10px] font-bold">Profile</span>
      </button>
    </nav>
  );
};

export default BottomNav;
