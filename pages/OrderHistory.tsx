
import React from 'react';
import { AppView } from '../types';

interface OrderHistoryProps {
  setView: (view: AppView) => void;
}

const OrderHistory: React.FC<OrderHistoryProps> = ({ setView }) => {
  const orders = [
    {
      id: '8291',
      date: 'Sep 12, 2023',
      items: 'Veg Thali, Poha',
      price: 245,
      status: 'Delivered',
      chef: 'Mom Anita',
      img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=200'
    },
    {
      id: '8104',
      date: 'Sep 08, 2023',
      items: 'Aloo Paratha (2 pcs), Curd',
      price: 180,
      status: 'Delivered',
      chef: 'Mom Sunita',
      img: 'https://images.unsplash.com/photo-1626777553732-48995abb748e?q=80&w=200'
    },
    {
      id: '7982',
      date: 'Aug 25, 2023',
      items: 'Special Festive Thali',
      price: 320,
      status: 'Cancelled',
      chef: 'Mom Anita',
      img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=200'
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-32 bg-background-light dark:bg-background-dark">
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md p-4 pb-3 flex items-center justify-between border-b border-gray-100 dark:border-zinc-800">
        <button onClick={() => setView('Home')} className="size-10 flex items-center justify-center rounded-full">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">My Orders</h2>
        <div className="size-10 flex items-center justify-center">
          <span className="material-symbols-outlined">search</span>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="flex border-b border-primary/10 gap-8 text-sm font-bold text-zinc-400">
          <button className="border-b-[3px] border-primary text-primary pb-3 px-1">All</button>
          <button className="pb-3 px-1">Active</button>
          <button className="pb-3 px-1">Completed</button>
        </div>

        <section className="space-y-4">
          <h3 className="text-lg font-bold mt-4">September 2023</h3>
          {orders.map(order => (
            <div key={order.id} className={`bg-white dark:bg-zinc-900 rounded-2xl p-4 shadow-sm border border-orange-100 dark:border-zinc-800 transition-opacity ${order.status === 'Cancelled' ? 'opacity-60' : ''}`}>
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined text-sm ${order.status === 'Cancelled' ? 'text-red-500' : 'text-green-600'}`}>
                      {order.status === 'Cancelled' ? 'cancel' : 'check_circle'}
                    </span>
                    <p className="text-xs text-zinc-500 font-medium">{order.status} • {order.date}</p>
                  </div>
                  <h4 className="font-bold">Order #{order.id}</h4>
                </div>
                <p className="font-bold text-primary">₹{order.price}</p>
              </div>

              <div className="flex gap-4 items-center mb-4">
                <div className="h-16 w-16 rounded-xl overflow-hidden shadow-sm">
                  <img src={order.img} alt="Order" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col">
                  <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200">{order.items}</p>
                  <p className="text-[10px] text-zinc-400">Made with love by {order.chef}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-orange-50 dark:border-zinc-800">
                <button className="flex-1 py-2 bg-primary/10 text-primary text-xs font-bold rounded-xl active:scale-95 transition-all">
                  Rate & Review
                </button>
                <button className="flex-1 py-2 bg-primary text-white text-xs font-bold rounded-xl shadow-md shadow-primary/20 active:scale-95 transition-all">
                  Reorder
                </button>
              </div>
            </div>
          ))}
        </section>

        <div className="flex flex-col items-center justify-center py-10 opacity-40">
          <span className="material-symbols-outlined text-primary text-3xl mb-2">cooking</span>
          <p className="text-xs font-medium text-center italic">
            "Hope you enjoyed Mom's cooking!<br/>Keeping it homely & hygienic always."
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;
