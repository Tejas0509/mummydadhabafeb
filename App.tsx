
import React, { useState, useEffect } from 'react';
import { AppView, CartItem, UserProfile } from './types';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import Subscription from './pages/Subscription';
import OrderHistory from './pages/OrderHistory';
import Profile from './pages/Profile';
import TrackOrder from './pages/TrackOrder';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('Onboarding');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user] = useState<UserProfile>({
    name: 'Siddharth V.',
    role: 'Senior Analyst',
    office: 'HDFC Bank, BKC Branch',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQBA_tdLSIMFO7HA898K6TfCgvgQzoCFGcHHdp16EEuLLKpL8clfl11Xo4pWtuNd2BDzDco5xLt2H4WIDD4FDYRhEBCN8a9PYt39PTnObhCktt6xiNRhGe711-t5JedXP6bZ9YdWvH4u8j5c80jb2ItPFs4INTMV-0b7T95Jh1Gqx3errDwxBeEDDF3Jj7YHImiDZHBlsNKA0nqChMTmd0pjaQ05y65NVfP2kaNCjAtvKSnZTK5z_5xsD0P1Cnek82hO0DExxb3m__'
  });

  const addToCart = (meal: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === meal.id);
      if (existing) {
        return prev.map(item => item.id === meal.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...meal, quantity: 1 }];
    });
  };

  const renderView = () => {
    switch (view) {
      case 'Onboarding':
        return <Onboarding onComplete={() => setView('Home')} />;
      case 'Home':
        return <Home addToCart={addToCart} user={user} setView={setView} />;
      case 'Subscription':
        return <Subscription setView={setView} />;
      case 'Orders':
        return <OrderHistory setView={setView} />;
      case 'Profile':
        return <Profile user={user} setView={setView} />;
      case 'Track':
        return <TrackOrder setView={setView} />;
      default:
        return <Home addToCart={addToCart} user={user} setView={setView} />;
    }
  };

  return (
    <div className="flex justify-center bg-gray-100 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col max-w-[430px] bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden">
        {renderView()}
        {view !== 'Onboarding' && (
          <BottomNav activeView={view} setView={setView} cartCount={cart.reduce((a, b) => a + b.quantity, 0)} />
        )}
      </div>
    </div>
  );
};

export default App;
