import React, { useState, useEffect } from 'react';
import { Utensils, ShoppingBag, MapPin, Search, Star, Plus, Minus, Check, ArrowRight, Truck, Navigation } from 'lucide-react';
import confetti from 'canvas-confetti';

interface DishItem {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  rating: number;
  time: string;
  emoji: string;
  category: string;
}

const MENU_ITEMS: DishItem[] = [
  { id: '1', name: 'Truffle Wagyu Burger', restaurant: 'Umami Craft Grill', price: 14.50, rating: 4.9, time: '20-25m', emoji: '🍔', category: 'Burgers' },
  { id: '2', name: 'Artisan Woodfire Pizza', restaurant: 'Napoli Rustica', price: 18.00, rating: 4.8, time: '25-30m', emoji: '🍕', category: 'Pizza' },
  { id: '3', name: 'Spicy Tonkotsu Ramen', restaurant: 'Ramen Ichiban', price: 13.25, rating: 4.9, time: '15-20m', emoji: '🍜', category: 'Asian' },
  { id: '4', name: 'Matcha Boba Latte', restaurant: 'Zen Tea Bar', price: 6.50, rating: 4.7, time: '10-15m', emoji: '🧋', category: 'Drinks' },
  { id: '5', name: 'Salmon Avocado Bowl', restaurant: 'Poke Fresh Co.', price: 15.75, rating: 4.9, time: '15-25m', emoji: '🥗', category: 'Healthy' },
];

export const QuickBiteApp: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [cart, setCart] = useState<{ [id: string]: number }>({ '1': 1 });
  const [activeView, setActiveView] = useState<'menu' | 'cart' | 'tracking'>('menu');
  const [searchQuery, setSearchQuery] = useState('');
  const [driverProgress, setDriverProgress] = useState(65);
  const [driverStatus, setDriverStatus] = useState('Driver is 4 mins away');

  const categories = ['All', 'Burgers', 'Pizza', 'Asian', 'Drinks', 'Healthy'];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.restaurant.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const current = prev[id] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  const totalCartCount = Object.values(cart).reduce((sum: number, count: number) => sum + count, 0);
  const subtotal = Object.entries(cart).reduce((sum: number, [id, count]) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    return sum + (item ? item.price * (count as number) : 0);
  }, 0);
  const deliveryFee = subtotal > 0 ? 2.50 : 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    setActiveView('tracking');
    setDriverProgress(15);
    setDriverStatus('Order confirmed by Chef');
    confetti({ particleCount: 35, spread: 70, origin: { y: 0.6 } });
  };

  // Driver radar simulator
  useEffect(() => {
    if (activeView === 'tracking') {
      const interval = setInterval(() => {
        setDriverProgress((prev) => {
          if (prev >= 100) {
            setDriverStatus('Delivered! Enjoy your meal 🍽️');
            return 100;
          }
          if (prev > 75) setDriverStatus('Driver is approaching your lobby');
          else if (prev > 45) setDriverStatus('Driver on Highway 101');
          return prev + 5;
        });
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [activeView]);

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none text-xs">
      {/* App Header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-slate-950 font-bold shadow-sm shadow-orange-500/20">
            <Utensils className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="font-bold text-slate-100 leading-tight">QuickBite</div>
            <div className="text-[10px] text-orange-400 flex items-center gap-0.5">
              <MapPin className="w-2.5 h-2.5" /> Tagum City Hub
            </div>
          </div>
        </div>

        <button
          onClick={() => setActiveView(activeView === 'cart' ? 'menu' : 'cart')}
          className="relative px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30 hover:bg-orange-500/30 active:scale-95 transition-all flex items-center gap-1.5"
        >
          <ShoppingBag className="w-3 h-3" />
          <span className="font-bold font-mono">{totalCartCount}</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 no-scrollbar">
        {activeView === 'menu' && (
          <>
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search food, cafes & dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-orange-500/50"
              />
            </div>

            {/* Promo Banner */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 text-white flex justify-between items-center shadow-md">
              <div>
                <span className="text-[9px] uppercase tracking-wider font-extrabold bg-black/30 px-1.5 py-0.5 rounded">
                  SPECIAL OFFER
                </span>
                <div className="font-bold text-sm mt-1">20% Off React Native Fest</div>
                <div className="text-[10px] opacity-90">Code: EXPO2026</div>
              </div>
              <span className="text-3xl">🍔</span>
            </div>

            {/* Categories Carousel */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-full text-[11px] whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-orange-500 text-slate-950 font-bold shadow-sm shadow-orange-500/30'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Dishes List */}
            <div className="space-y-2">
              {filteredItems.map((dish) => {
                const countInCart = cart[dish.id] || 0;
                return (
                  <div
                    key={dish.id}
                    className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-11 h-11 rounded-xl bg-slate-800/80 flex items-center justify-center text-2xl">
                        {dish.emoji}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-100 text-xs">{dish.name}</div>
                        <div className="text-[10px] text-slate-400">{dish.restaurant}</div>
                        <div className="flex items-center gap-2 mt-0.5 text-[10px] font-mono">
                          <span className="text-orange-400 font-bold">${dish.price.toFixed(2)}</span>
                          <span className="flex items-center text-amber-400">
                            <Star className="w-2.5 h-2.5 fill-amber-400 mr-0.5" />
                            {dish.rating}
                          </span>
                          <span className="text-slate-500">• {dish.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {countInCart > 0 ? (
                        <div className="flex items-center gap-1 bg-slate-800 rounded-lg p-0.5 border border-slate-700">
                          <button
                            onClick={() => removeFromCart(dish.id)}
                            className="p-1 rounded text-slate-300 hover:bg-slate-700"
                          >
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="text-[11px] font-mono font-bold px-1">{countInCart}</span>
                          <button
                            onClick={() => addToCart(dish.id)}
                            className="p-1 rounded text-slate-300 hover:bg-slate-700"
                          >
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(dish.id)}
                          className="px-2 py-1 rounded-lg bg-orange-500/20 text-orange-400 border border-orange-500/30 hover:bg-orange-500 hover:text-slate-950 transition-all font-semibold"
                        >
                          + Add
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {activeView === 'cart' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-200">Your Basket</span>
              <button
                onClick={() => setActiveView('menu')}
                className="text-orange-400 text-[11px] hover:underline"
              >
                + Add more items
              </button>
            </div>

            {totalCartCount === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <ShoppingBag className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p>Your basket is currently empty.</p>
                <button
                  onClick={() => setActiveView('menu')}
                  className="mt-3 px-3 py-1.5 rounded-lg bg-orange-500 text-slate-950 font-bold"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  {Object.entries(cart).map(([id, qty]) => {
                    const dish = MENU_ITEMS.find((m) => m.id === id);
                    if (!dish) return null;
                    return (
                      <div
                        key={id}
                        className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{dish.emoji}</span>
                          <div>
                            <div className="font-semibold text-xs text-slate-200">{dish.name}</div>
                            <div className="text-[10px] text-orange-400 font-mono">
                              ${dish.price.toFixed(2)} × {qty}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => removeFromCart(id)}
                            className="p-1 rounded bg-slate-800 text-slate-400"
                          >
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="font-mono px-1.5 font-bold">{qty}</span>
                          <button
                            onClick={() => addToCart(id)}
                            className="p-1 rounded bg-slate-800 text-slate-400"
                          >
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Price Breakdown */}
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-slate-400">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-slate-200">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee (Hyperlocal)</span>
                    <span className="font-mono text-slate-200">${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-slate-100 pt-2 border-t border-slate-800 text-sm">
                    <span>Total Amount</span>
                    <span className="font-mono text-orange-400">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-1.5 shadow-lg shadow-orange-500/20 active:scale-95 transition-all"
                >
                  Confirm & Place Order <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        )}

        {activeView === 'tracking' && (
          <div className="space-y-3">
            {/* Live GPS Radar Card */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-orange-500/40 relative overflow-hidden">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase font-mono tracking-wider text-orange-400 flex items-center gap-1">
                  <Navigation className="w-3 h-3 text-orange-400 animate-spin" /> Live Radar
                </span>
                <span className="text-[10px] font-mono bg-orange-500/20 px-2 py-0.5 rounded-full text-orange-300">
                  Order #RN-8942
                </span>
              </div>

              {/* Simulated Map View */}
              <div className="h-28 rounded-xl bg-slate-950 border border-slate-800 relative flex items-center justify-center overflow-hidden">
                {/* Grid lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />

                {/* Road Line */}
                <div className="absolute w-3/4 h-1 bg-orange-500/30 rounded-full" />

                {/* Destination Point */}
                <div className="absolute right-6 flex flex-col items-center">
                  <MapPin className="w-5 h-5 text-rose-500 fill-rose-500" />
                  <span className="text-[8px] font-bold text-slate-300">You</span>
                </div>

                {/* Moving Driver Marker */}
                <div
                  className="absolute transition-all duration-1000 flex flex-col items-center"
                  style={{ left: `${Math.max(10, Math.min(75, driverProgress * 0.75))}%` }}
                >
                  <div className="w-7 h-7 rounded-full bg-orange-500 text-slate-950 flex items-center justify-center shadow-lg shadow-orange-500/50">
                    <Truck className="w-4 h-4" />
                  </div>
                  <span className="text-[8px] font-mono text-orange-300 mt-0.5">Courier</span>
                </div>
              </div>

              {/* Progress status */}
              <div className="mt-3">
                <div className="flex justify-between text-[11px] font-medium text-slate-300 mb-1">
                  <span>{driverStatus}</span>
                  <span className="font-mono text-orange-400">{driverProgress}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-orange-500 h-full rounded-full transition-all duration-700"
                    style={{ width: `${driverProgress}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveView('menu')}
              className="w-full py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-800"
            >
              Back to Menu
            </button>
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="p-2 border-t border-slate-800/80 bg-slate-900/90 flex justify-around">
        <button
          onClick={() => setActiveView('menu')}
          className={`flex-1 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
            activeView === 'menu' ? 'bg-orange-500/20 text-orange-300' : 'text-slate-400'
          }`}
        >
          Explore
        </button>
        <button
          onClick={() => setActiveView('cart')}
          className={`flex-1 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
            activeView === 'cart' ? 'bg-orange-500/20 text-orange-300' : 'text-slate-400'
          }`}
        >
          Cart ({totalCartCount})
        </button>
        <button
          onClick={() => setActiveView('tracking')}
          className={`flex-1 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
            activeView === 'tracking' ? 'bg-orange-500/20 text-orange-300' : 'text-slate-400'
          }`}
        >
          Radar
        </button>
      </div>
    </div>
  );
};
