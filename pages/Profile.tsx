
import React from 'react';
import { UserProfile, AppView } from '../types';

interface ProfileProps {
  user: UserProfile;
  setView: (view: AppView) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, setView }) => {
  return (
    <div className="flex-1 overflow-y-auto pb-32 bg-background-light dark:bg-background-dark">
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md p-4 pb-3 flex items-center justify-between border-b border-gray-100 dark:border-zinc-800">
        <button onClick={() => setView('Home')} className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">Your Profile</h2>
        <div className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined">settings</span>
        </div>
      </div>

      <div className="flex flex-col items-center p-8 bg-white dark:bg-zinc-950 border-b border-orange-50 dark:border-zinc-800">
        <div className="relative mb-4">
          <div className="size-24 rounded-full border-4 border-primary/20 bg-cover bg-center shadow-lg" style={{ backgroundImage: `url(${user.avatar})` }}></div>
          <button className="absolute bottom-0 right-0 bg-primary p-2 rounded-full border-2 border-white shadow-md">
            <span className="material-symbols-outlined text-white text-xs">edit</span>
          </button>
        </div>
        <h3 className="text-xl font-bold">{user.name}</h3>
        <p className="text-sm text-zinc-500 font-medium">{user.role} | {user.office}</p>
      </div>

      <div className="p-4 space-y-6">
        {/* Hygiene Promise Card */}
        <div className="bg-primary/5 dark:bg-primary/10 rounded-2xl border border-primary/10 p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary text-white p-2 rounded-lg">
              <span className="material-symbols-outlined fill-1">verified</span>
            </div>
            <div>
              <h3 className="text-primary dark:text-white font-bold text-sm">Mummy's Promise</h3>
              <p className="text-[10px] text-sage uppercase font-bold tracking-tighter">Hygiene & Freshness Standards</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-[10px] font-medium text-zinc-600 dark:text-zinc-400">
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-primary text-xs">check_circle</span>
              <p>Zero Preservatives</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-primary text-xs">check_circle</span>
              <p>Daily Fresh Produce</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-primary text-xs">check_circle</span>
              <p>Triple-Washed Veggies</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-primary text-xs">check_circle</span>
              <p>FSSAI Certified</p>
            </div>
          </div>
        </div>

        {/* Action Items */}
        <div className="space-y-3">
          <div className="flex items-center gap-4 bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-orange-50 dark:border-zinc-800 shadow-sm">
            <div className="size-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">corporate_fare</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold">Office Address</p>
              <p className="text-xs text-zinc-400 line-clamp-1">{user.office}</p>
            </div>
            <span className="material-symbols-outlined text-zinc-300">edit</span>
          </div>

          <div className="flex items-center gap-4 bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-orange-50 dark:border-zinc-800 shadow-sm">
            <div className="size-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">credit_card</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold">Payment Methods</p>
              <p className="text-xs text-zinc-400">Corporate Card •••• 4242</p>
            </div>
            <span className="material-symbols-outlined text-zinc-300">chevron_right</span>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-orange-50 dark:border-zinc-800 shadow-sm divide-y divide-orange-50 dark:divide-zinc-800">
          <button className="w-full px-6 py-4 flex items-center justify-between text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-zinc-400">history</span>
              <span>Order History</span>
            </div>
            <span className="material-symbols-outlined text-zinc-300">chevron_right</span>
          </button>
          <button className="w-full px-6 py-4 flex items-center justify-between text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-zinc-400">help_center</span>
              <span>Customer Support</span>
            </div>
            <span className="material-symbols-outlined text-zinc-300">chevron_right</span>
          </button>
          <button className="w-full px-6 py-4 flex items-center justify-between text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined">logout</span>
              <span>Log Out</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
