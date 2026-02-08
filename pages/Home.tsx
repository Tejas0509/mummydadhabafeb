
import React, { useState } from 'react';
import { MOCK_MEALS } from '../constants';
import { UserProfile, AppView } from '../types';
import { getMealRecommendation } from '../services/geminiService';

interface HomeProps {
  addToCart: (meal: any) => void;
  user: UserProfile;
  setView: (view: AppView) => void;
}

const Home: React.FC<HomeProps> = ({ addToCart, user, setView }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [aiMood, setAiMood] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const handleAiRecommendation = async () => {
    if (!aiMood) return;
    setIsLoadingAi(true);
    const suggestion = await getMealRecommendation(aiMood);
    setAiSuggestion(suggestion);
    setIsLoadingAi(false);
  };

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner'];
  const filteredMeals = activeCategory === 'All' 
    ? MOCK_MEALS 
    : MOCK_MEALS.filter(m => m.category === activeCategory);

  return (
    <div className="flex-1 overflow-y-auto pb-32 bg-background-light dark:bg-zinc-950">
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-zinc-950/80 ios-blur px-4 pt-4 pb-3 border-b border-orange-100 dark:border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <h1 className="font-handwritten text-[28px] leading-none text-primary">Mummy da dhaba</h1>
            <div className="flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-corporate-green text-sm fill-1">location_on</span>
              <span className="text-[11px] font-bold text-zinc-600 uppercase tracking-tight">{user.office}</span>
              <span className="material-symbols-outlined text-zinc-400 text-xs">keyboard_arrow_down</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full bg-orange-50 dark:bg-zinc-800 text-primary">
              <span className="material-symbols-outlined text-xl">notifications</span>
            </button>
            <div 
              onClick={() => setView('Profile')}
              className="w-10 h-10 rounded-full border-2 border-primary/20 bg-cover bg-center shadow-sm cursor-pointer" 
              style={{ backgroundImage: `url(${user.avatar})` }}
            ></div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xl">search</span>
            <input className="w-full pl-10 pr-4 py-2.5 bg-zinc-100 dark:bg-zinc-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50" placeholder="Search for mom-made meals..." type="text"/>
          </div>
          <button 
            onClick={() => setView('Subscription')}
            className="flex items-center gap-2 bg-corporate-green text-white px-3 rounded-xl shadow-sm"
          >
            <span className="material-symbols-outlined text-lg">calendar_month</span>
            <span className="text-xs font-bold whitespace-nowrap">Schedule</span>
          </button>
        </div>
      </header>

      <main className="p-4 space-y-6">
        {/* Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-corporate-green to-[#043327] p-6 text-white shadow-xl">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-3">
              <span className="material-symbols-outlined text-[14px] text-accent fill-1">verified</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">Corporate Subscription</span>
            </div>
            <h3 className="text-2xl font-serif font-bold leading-tight">Ghar Ka Swaad,<br/>Every Single Day</h3>
            <p className="text-white/70 text-sm mt-2 mb-5">Save 25% on weekly office lunch & dinner plans.</p>
            <button 
              onClick={() => setView('Subscription')}
              className="bg-accent text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-accent/20"
            >
              View Plans <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          <div className="absolute right-[-30px] top-[-20px] opacity-10">
            <span className="material-symbols-outlined text-[200px]">temple_hindu</span>
          </div>
        </div>

        {/* AI Helper Section */}
        <div className="bg-primary/5 dark:bg-primary/10 p-5 rounded-2xl border border-primary/10">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-primary">psychology</span>
            <h4 className="text-sm font-bold text-primary">Ask Mom: What to eat?</h4>
          </div>
          <div className="flex gap-2">
            <input 
              value={aiMood}
              onChange={(e) => setAiMood(e.target.value)}
              className="flex-1 bg-white dark:bg-zinc-800 border-none rounded-xl text-xs px-4 py-2"
              placeholder="e.g. Feeling tired, need energy"
            />
            <button 
              onClick={handleAiRecommendation}
              disabled={isLoadingAi}
              className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              {isLoadingAi ? '...' : 'Ask'}
            </button>
          </div>
          {aiSuggestion && (
            <div className="mt-3 text-xs font-handwriting text-primary border-t border-primary/10 pt-2 italic">
              "{aiSuggestion}"
            </div>
          )}
        </div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold shrink-0 transition-all ${
                activeCategory === cat ? 'bg-primary text-white shadow-md' : 'bg-white dark:bg-zinc-900 border border-orange-100 dark:border-zinc-800 text-zinc-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Meal of the Day */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-zinc-800 dark:text-zinc-200">
              <span className="material-symbols-outlined text-primary fill-1">stars</span>
              Mummy's Special
            </h2>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-lg border border-orange-50 dark:border-zinc-800">
            <div className="relative h-48 bg-cover bg-center" style={{ backgroundImage: `url(${MOCK_MEALS[0].image})` }}>
              <div className="absolute top-3 right-3">
                <span className="bg-white/95 px-3 py-1 rounded-full text-[10px] font-bold text-primary flex items-center gap-1 shadow-sm">
                  <span className="material-symbols-outlined text-xs fill-1">favorite</span> Best Seller
                </span>
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-serif font-bold text-zinc-800 dark:text-zinc-100">{MOCK_MEALS[0].name}</h4>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{MOCK_MEALS[0].description}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">₹{MOCK_MEALS[0].price}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => addToCart(MOCK_MEALS[0])}
                  className="flex-1 bg-primary text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-lg">add_shopping_cart</span> Add to Tray
                </button>
                <button 
                  onClick={() => setView('Track')}
                  className="bg-corporate-green text-white px-5 rounded-xl flex items-center justify-center"
                >
                  <span className="material-symbols-outlined">schedule</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* More Meals */}
        <section className="grid grid-cols-2 gap-4">
          {filteredMeals.slice(1).map(meal => (
            <div key={meal.id} className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-orange-50 dark:border-zinc-800 shadow-sm flex flex-col">
              <div className="h-32 bg-cover bg-center" style={{ backgroundImage: `url(${meal.image})` }}></div>
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-zinc-800 dark:text-zinc-100">{meal.name}</h4>
                  <p className="text-[10px] text-zinc-500 line-clamp-1">{meal.category}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm font-bold text-primary">₹{meal.price}</span>
                  <button 
                    onClick={() => addToCart(meal)}
                    className="w-8 h-8 flex items-center justify-center bg-primary/5 text-primary rounded-lg border border-primary/10"
                  >
                    <span className="material-symbols-outlined text-lg">add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Group Savings Card */}
        <div 
          onClick={() => setView('Orders')}
          className="bg-cream dark:bg-zinc-900 p-4 rounded-2xl border border-primary/20 flex items-center justify-between cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">groups</span>
            </div>
            <div>
              <p className="text-sm font-bold">Office Group Order</p>
              <p className="text-[10px] text-sage">Join Amit, Priya +2 others</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-primary font-bold">Save ₹150</p>
            <span className="text-[10px] text-zinc-400">Lock order by 11 AM</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
