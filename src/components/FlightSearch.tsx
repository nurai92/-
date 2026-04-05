import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, PlaneTakeoff, PlaneLanding, ArrowRightLeft, Loader2, ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface Flight {
  id: string;
  airline: string;
  logo: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  type: string;
}

export default function FlightSearch() {
  const [tripType, setTripType] = useState<'round' | 'one-way'>('round');
  const [from, setFrom] = useState('Бишкек (FRU)');
  const [to, setTo] = useState('Стамбул (IST)');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<Flight[]>([]);

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      const mockFlights: Flight[] = [
        {
          id: '1',
          airline: 'Turkish Airlines',
          logo: 'https://www.vectorlogo.zone/logos/turkishairlines/turkishairlines-icon.svg',
          departureTime: '06:45',
          arrivalTime: '10:20',
          duration: '5ч 35м',
          price: 24500,
          type: 'Прямой'
        },
        {
          id: '2',
          airline: 'Pegasus Airlines',
          logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Pegasus_Airlines_logo.svg/1200px-Pegasus_Airlines_logo.svg.png',
          departureTime: '04:15',
          arrivalTime: '07:50',
          duration: '5ч 35м',
          price: 18900,
          type: 'Прямой'
        },
        {
          id: '3',
          airline: 'Aeroflot',
          logo: 'https://www.vectorlogo.zone/logos/aeroflot/aeroflot-icon.svg',
          departureTime: '14:20',
          arrivalTime: '21:10',
          duration: '8ч 50м',
          price: 21200,
          type: '1 пересадка'
        }
      ];
      setResults(mockFlights);
      setIsSearching(false);
    }, 2000);
  };

  const handleBook = (flight: Flight) => {
    const message = `Здравствуйте! Я хочу забронировать билет:
✈️ Маршрут: ${from} -> ${to}
🏢 Авиакомпания: ${flight.airline}
⏰ Время: ${flight.departureTime}
💰 Цена: ${flight.price.toLocaleString()} сом
📅 Тип: ${tripType === 'round' ? 'Туда и обратно' : 'В одну сторону'}`;
    
    const whatsappUrl = `https://wa.me/996500675111?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <AnimatePresence mode="wait">
        {!results.length && !isSearching ? (
          <motion.div 
            key="search-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-5 md:p-8 shadow-2xl"
          >
            <div className="flex flex-wrap gap-2 mb-6 md:mb-8 justify-center md:justify-start">
              <button
                onClick={() => setTripType('round')}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-widest transition-all",
                  tripType === 'round' ? "bg-gold text-luxury-black shadow-[0_0_15px_rgba(212,175,55,0.3)]" : "text-white/40 hover:text-white hover:bg-white/5"
                )}
              >
                Туда и обратно
              </button>
              <button
                onClick={() => setTripType('one-way')}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-widest transition-all",
                  tripType === 'one-way' ? "bg-gold text-luxury-black shadow-[0_0_15px_rgba(212,175,55,0.3)]" : "text-white/40 hover:text-white hover:bg-white/5"
                )}
              >
                В одну сторону
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-11 gap-3 md:gap-4 items-end">
              {/* From */}
              <div className="lg:col-span-3 relative group">
                <label className="absolute -top-2 left-4 px-1 bg-[#0a0a0a] text-[9px] uppercase tracking-[0.2em] text-gold font-black z-10">Откуда</label>
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 group-focus-within:border-gold transition-all duration-300">
                  <PlaneTakeoff className="w-5 h-5 text-gold/70 group-focus-within:text-gold" />
                  <input 
                    type="text" 
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder="Бишкек (FRU)" 
                    className="bg-transparent border-none outline-none w-full text-white placeholder:text-white/20 font-medium"
                  />
                </div>
              </div>

              {/* Swap Button */}
              <div className="hidden lg:flex lg:col-span-1 justify-center items-center pb-2">
                <button 
                  onClick={() => {
                    const temp = from;
                    setFrom(to);
                    setTo(temp);
                  }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all group"
                >
                  <ArrowRightLeft className="w-4 h-4 text-white/40 group-hover:text-gold transition-colors" />
                </button>
              </div>

              {/* To */}
              <div className="lg:col-span-3 relative group">
                <label className="absolute -top-2 left-4 px-1 bg-[#0a0a0a] text-[9px] uppercase tracking-[0.2em] text-gold font-black z-10">Куда</label>
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 group-focus-within:border-gold transition-all duration-300">
                  <PlaneLanding className="w-5 h-5 text-gold/70 group-focus-within:text-gold" />
                  <input 
                    type="text" 
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="Стамбул (IST)" 
                    className="bg-transparent border-none outline-none w-full text-white placeholder:text-white/20 font-medium"
                  />
                </div>
              </div>

              {/* Dates */}
              <div className="lg:col-span-2 relative group">
                <label className="absolute -top-2 left-4 px-1 bg-[#0a0a0a] text-[9px] uppercase tracking-[0.2em] text-gold font-black z-10">Даты</label>
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 group-focus-within:border-gold transition-all duration-300">
                  <Calendar className="w-5 h-5 text-gold/70 group-focus-within:text-gold" />
                  <input 
                    type="text" 
                    placeholder="12 Окт - 24 Окт" 
                    className="bg-transparent border-none outline-none w-full text-white placeholder:text-white/20 font-medium"
                  />
                </div>
              </div>

              {/* Passengers */}
              <div className="lg:col-span-2 relative group">
                <label className="absolute -top-2 left-4 px-1 bg-[#0a0a0a] text-[9px] uppercase tracking-[0.2em] text-gold font-black z-10">Пассажиры</label>
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 group-focus-within:border-gold transition-all duration-300">
                  <Users className="w-5 h-5 text-gold/70 group-focus-within:text-gold" />
                  <select className="bg-transparent border-none outline-none w-full text-white appearance-none font-medium cursor-pointer">
                    <option className="bg-[#0a0a0a]">1 Взрослый, Эконом</option>
                    <option className="bg-[#0a0a0a]">1 Взрослый, Бизнес</option>
                    <option className="bg-[#0a0a0a]">2 Взрослых, Бизнес</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 md:mt-10 flex justify-center">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSearch}
                className="w-full md:w-auto bg-gold text-luxury-black px-16 py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(212,175,55,0.2)] hover:shadow-[0_15px_40px_rgba(212,175,55,0.4)] transition-all"
              >
                <Search className="w-5 h-5" />
                Найти билеты
              </motion.button>
            </div>
          </motion.div>
        ) : isSearching ? (
          <motion.div 
            key="searching"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem]"
          >
            <Loader2 className="w-12 h-12 text-gold animate-spin mb-4" />
            <p className="text-white/60 font-medium tracking-widest uppercase text-xs">Ищем лучшие предложения...</p>
          </motion.div>
        ) : (
          <motion.div 
            key="results"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-white font-bold text-xl">Результаты поиска: {from} — {to}</h3>
              <button 
                onClick={() => setResults([])}
                className="text-gold text-sm font-bold uppercase tracking-widest hover:underline"
              >
                Изменить поиск
              </button>
            </div>
            
            {results.map((flight) => (
              <motion.div 
                key={flight.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-gold/30 transition-all group"
              >
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <div className="w-12 h-12 bg-white rounded-lg p-2 flex items-center justify-center">
                    <img src={flight.logo} alt={flight.airline} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="text-white font-bold">{flight.airline}</p>
                    <p className="text-white/40 text-xs uppercase tracking-widest">{flight.type}</p>
                  </div>
                </div>

                <div className="flex items-center gap-8 flex-1 justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{flight.departureTime}</p>
                    <p className="text-white/40 text-xs uppercase tracking-widest">{from.split(' ')[0]}</p>
                  </div>
                  <div className="flex flex-col items-center gap-1 px-4 border-x border-white/10">
                    <p className="text-[10px] text-white/30 uppercase tracking-widest">{flight.duration}</p>
                    <div className="w-20 h-[1px] bg-white/20 relative">
                      <div className="absolute -top-1 right-0 w-2 h-2 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
                    </div>
                    <Clock className="w-3 h-3 text-white/20" />
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{flight.arrivalTime}</p>
                    <p className="text-white/40 text-xs uppercase tracking-widest">{to.split(' ')[0]}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 w-full md:w-auto">
                  <p className="text-3xl font-black text-gold">{flight.price.toLocaleString()} <span className="text-sm font-normal">сом</span></p>
                  <button 
                    onClick={() => handleBook(flight)}
                    className="bg-gold text-luxury-black px-8 py-3 rounded-xl font-bold text-sm uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2"
                  >
                    Купить <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}

            <div className="bg-gold/10 border border-gold/20 rounded-2xl p-4 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-gold" />
              <p className="text-white/80 text-sm">Все платежи защищены. После оплаты билет придет на вашу почту и в WhatsApp.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
