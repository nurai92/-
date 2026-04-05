import React from 'react';
import { motion } from 'motion/react';
import { Plane, ShieldCheck, Clock, Star, MapPin, Phone, MessageCircle, Flame, Instagram, CreditCard, Landmark, Bitcoin } from 'lucide-react';
import FlightSearch from './components/FlightSearch';
import ChatBot from './components/ChatBot';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-luxury-black/80 backdrop-blur-md border-bottom border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
              <Plane className="text-luxury-black w-6 h-6" />
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight uppercase">АВИАКАССА TOK<span className="text-gold">MOK</span> PREMIUM</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium text-white/70">
            <a href="#search" className="hover:text-gold transition-colors">Поиск</a>
            <a href="#services" className="hover:text-gold transition-colors">Услуги</a>
            <a href="#destinations" className="hover:text-gold transition-colors">Направления</a>
            <a href="#bookings" className="hover:text-gold transition-colors">Бронирования</a>
            <a href="#reviews" className="hover:text-gold transition-colors">Отзывы</a>
            <a href="#payments" className="hover:text-gold transition-colors">Оплата</a>
            <a href="#contact" className="hover:text-gold transition-colors">Контакты</a>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="https://wa.me/996500675111" 
              target="_blank" 
              className="bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all"
            >
              <MessageCircle className="w-4 h-4 text-green-500" />
              WhatsApp
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Flight View" 
            className="w-full h-full object-cover opacity-40 scale-105 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-transparent to-luxury-black" />
          <div className="absolute inset-0 bg-luxury-black/20" />
        </div>

        <div className="relative z-10 text-center mb-12 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Ваш надежный партнер в небе</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
              Путешествуйте с <br /> 
              <span className="italic text-gold">безупречным</span> комфортом
            </h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Премиальная авиакасса в центре Токмока. Мы берем на себя все заботы о вашем перелете, от подбора лучших стыковок до VIP-трансфера.
            </p>
          </motion.div>
        </div>

        <motion.div 
          id="search"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 w-full"
        >
          <FlightSearch />
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Почему выбирают нас?</h2>
            <div className="w-20 h-1 bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldCheck className="w-8 h-8 text-gold" />,
                title: "Гарантия лучшей цены",
                desc: "Мы находим эксклюзивные тарифы, недоступные в обычных поисковиках."
              },
              {
                icon: <Clock className="w-8 h-8 text-gold" />,
                title: "Поддержка 24/7",
                desc: "Ваш персональный менеджер на связи в любое время суток в любой точке мира."
              },
              {
                icon: <Star className="w-8 h-8 text-gold" />,
                title: "VIP Обслуживание",
                desc: "Доступ в бизнес-залы, ускоренная регистрация и индивидуальный подход."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-gold/30 transition-all"
              >
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-white/50 font-light leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section id="destinations" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-serif mb-2">Популярные направления</h2>
              <p className="text-white/50">Лучшие предложения из Кыргызстана на этой неделе</p>
            </div>
            <button className="text-gold border-b border-gold/30 pb-1 hover:border-gold transition-all uppercase tracking-widest text-xs font-bold">
              Смотреть все
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { city: "Стамбул", price: "от 18 500 сом", img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=800" },
              { city: "Дубай", price: "от 22 300 сом", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800" },
              { city: "Москва", price: "от 12 900 сом", img: "https://images.unsplash.com/photo-1513326738677-b964603b136d?auto=format&fit=crop&q=80&w=800" },
            ].map((dest, i) => (
              <div key={i} className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer">
                <img 
                  src={dest.img} 
                  alt={dest.city} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-2xl font-serif mb-1">{dest.city}</h3>
                  <p className="text-gold font-bold">{dest.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Details Section */}
      <section id="bookings" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Детали бронирования</h2>
            <div className="w-20 h-1 bg-gold mx-auto" />
            <p className="mt-4 text-white/50">Статус ваших текущих рейсов в режиме реального времени</p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[800px] bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
              <div className="grid grid-cols-4 p-6 border-b border-white/10 bg-white/5 text-xs uppercase tracking-widest font-bold text-gold">
                <div>Номер рейса</div>
                <div>Вылет</div>
                <div>Прибытие</div>
                <div>Статус</div>
              </div>
              
              {[
                { flight: "TK 345", dep: "10:30", arr: "14:45", status: "Подтверждено", statusColor: "text-green-400" },
                { flight: "QR 212", dep: "16:15", arr: "21:30", status: "В ожидании", statusColor: "text-gold" },
                { flight: "SU 188", dep: "08:45", arr: "12:10", status: "В пути", statusColor: "text-blue-400" },
                { flight: "FZ 762", dep: "22:00", arr: "03:15", status: "Запланирован", statusColor: "text-white/40" },
              ].map((booking, i) => (
                <div key={i} className="grid grid-cols-4 p-6 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors items-center">
                  <div className="font-mono text-lg">{booking.flight}</div>
                  <div className="text-white/70">{booking.dep}</div>
                  <div className="text-white/70">{booking.arr}</div>
                  <div>
                    <span className={`px-4 py-1 rounded-full border border-current text-[10px] uppercase font-bold tracking-widest ${booking.statusColor}`}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hot Tickets Section */}
      <section id="hot-tickets" className="py-24 px-6 bg-red-500/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-30" />
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.4)]">
              <Flame className="text-white w-7 h-7 animate-pulse" />
            </div>
            <div>
              <h2 className="text-4xl font-serif">Горящие билеты</h2>
              <p className="text-red-400/70 text-sm uppercase tracking-widest font-bold">Успейте забронировать до конца дня!</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { 
                from: "Бишкек", 
                to: "Анталья", 
                oldPrice: "24 500", 
                newPrice: "16 900", 
                date: "15 Апреля", 
                seats: "Осталось 3 места",
                img: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&q=80&w=800"
              },
              { 
                from: "Бишкек", 
                to: "Шарм-эль-Шейх", 
                oldPrice: "32 000", 
                newPrice: "24 500", 
                date: "18 Апреля", 
                seats: "Осталось 5 мест",
                img: "https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&q=80&w=800"
              },
              { 
                from: "Бишкек", 
                to: "Пхукет", 
                oldPrice: "58 000", 
                newPrice: "42 300", 
                date: "22 Апреля", 
                seats: "Осталось 2 места",
                img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&q=80&w=800"
              },
              { 
                from: "Бишкек", 
                to: "Сеул", 
                oldPrice: "45 000", 
                newPrice: "36 800", 
                date: "25 Апреля", 
                seats: "Осталось 4 места",
                img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=800"
              },
            ].map((ticket, i) => (
              <motion.div 
                key={i}
                whileHover={{ x: 10 }}
                className="relative h-48 rounded-3xl overflow-hidden group border border-white/10 hover:border-red-500/30 transition-all"
              >
                {/* Background Image */}
                <img 
                  src={ticket.img} 
                  alt={ticket.to} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/80 to-luxury-black/40" />
                
                {/* Content */}
                <div className="relative z-10 h-full p-6 flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-white/60 text-xs uppercase tracking-widest font-bold mb-2">
                      <span>{ticket.from}</span>
                      <div className="w-4 h-[1px] bg-white/40" />
                      <span className="text-red-400">{ticket.to}</span>
                    </div>
                    <h3 className="text-2xl font-serif mb-1">{ticket.to}</h3>
                    <p className="text-white/60 text-sm">{ticket.date} • <span className="text-red-400/80 font-bold">{ticket.seats}</span></p>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-white/40 text-sm line-through mb-1">{ticket.oldPrice} сом</p>
                    <p className="text-3xl font-serif text-gold font-bold">{ticket.newPrice} <span className="text-sm font-sans">сом</span></p>
                    <button className="mt-3 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-lg shadow-red-500/20">
                      Забрать
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 px-6 bg-luxury-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Что говорят наши клиенты</h2>
            <div className="w-20 h-1 bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Айбек Т.",
                text: "Отличный сервис! Подобрали билеты в Турцию по самой низкой цене. Очень вежливый персонал и уютный офис в Токмоке.",
                rating: 5
              },
              {
                name: "Марина С.",
                text: "Всегда покупаю билеты только здесь. Быстро, надежно и всегда на связи, если возникают вопросы по рейсу. Рекомендую!",
                rating: 5
              },
              {
                name: "Данияр К.",
                text: "Лучшая авиакасса в городе. Помогли с визой и подобрали сложный маршрут в США. Профессионалы своего дела.",
                rating: 5
              }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl relative"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-white/70 italic mb-6">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center text-gold font-bold">
                    {review.name[0]}
                  </div>
                  <span className="font-bold">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Options Section */}
      <section id="payments" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">Способы оплаты</h2>
            <div className="w-20 h-1 bg-gold mx-auto" />
            <p className="mt-4 text-white/50">Мы принимаем различные виды платежей для вашего удобства</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <CreditCard className="w-10 h-10 text-gold" />,
                title: "Банковские карты",
                desc: "Visa, Mastercard, Элкарт. Оплата через терминал в офисе или онлайн-ссылку.",
                logos: [
                  "https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg",
                  "https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                ]
              },
              {
                icon: <Landmark className="w-10 h-10 text-gold" />,
                title: "Банковский перевод",
                desc: "Прямой перевод на расчетный счет компании. Выставляем счета для юрлиц.",
                logos: [
                  "https://upload.wikimedia.org/wikipedia/commons/b/b3/Bank_icon.svg"
                ]
              },
              {
                icon: <Bitcoin className="w-10 h-10 text-gold" />,
                title: "Криптовалюта",
                desc: "Принимаем USDT (TRC20/ERC20), BTC. Быстрая и безопасная оплата из любой точки мира.",
                logos: [
                  "https://upload.wikimedia.org/wikipedia/commons/4/46/Bitcoin.svg",
                  "https://upload.wikimedia.org/wikipedia/commons/a/a4/Tether_Logo.svg"
                ]
              }
            ].map((payment, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-gold/30 transition-all flex flex-col items-center text-center"
              >
                <div className="mb-6 p-4 bg-gold/10 rounded-2xl">{payment.icon}</div>
                <h3 className="text-xl font-bold mb-4">{payment.title}</h3>
                <p className="text-white/50 font-light leading-relaxed mb-8">{payment.desc}</p>
                <div className="flex gap-4 mt-auto">
                  {payment.logos.map((logo, j) => (
                    <img key={j} src={logo} alt="Payment Logo" className="h-6 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all" referrerPolicy="no-referrer" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-serif mb-8">Ждем вас в нашем офисе</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-gold shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Адрес</h4>
                  <p className="text-white/50">г. Токмок, ул. Ленина 123 (ТЦ "Мега Сити", 1 этаж)</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-gold shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Телефон</h4>
                  <p className="text-white/50">0500 675 111</p>
                  <p className="text-white/50">0555 675 111</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-gold shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Режим работы</h4>
                  <p className="text-white/50">Пн-Сб: 09:00 — 19:00</p>
                  <p className="text-white/50">Вс: 10:00 — 16:00</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a 
                href="tel:0500675111"
                className="bg-gold text-luxury-black px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Позвонить: 0500 675 111
              </a>
              <a 
                href="https://2gis.kg/bishkek/search/%D0%A2%D0%BE%D0%BA%D0%BC%D0%BE%D0%BA%20%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%20123" 
                target="_blank"
                className="bg-[#24AD15] text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span className="bg-white text-[#24AD15] px-1.5 py-0.5 rounded text-[10px] font-black">2GIS</span>
                Открыть в 2ГИС
              </a>
            </div>
          </div>

          <a 
            href="https://2gis.kg/bishkek/search/%D0%A2%D0%BE%D0%BA%D0%BC%D0%BE%D0%BA%20%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%20123"
            target="_blank"
            className="h-[400px] rounded-3xl overflow-hidden grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700 border border-white/10 block group relative"
          >
            {/* Mock Map */}
            <div className="w-full h-full bg-zinc-900 flex items-center justify-center relative">
               <img 
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1200" 
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity"
                alt="Map Background"
                referrerPolicy="no-referrer"
               />
               <div className="relative z-10 text-center p-8">
                 <div className="w-16 h-16 bg-[#24AD15] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl animate-bounce">
                    <MapPin className="w-8 h-8 text-white" />
                 </div>
                 <p className="text-xl font-serif italic">Токмок, ул. Ленина 123</p>
                 <p className="text-sm text-[#24AD15] font-bold mt-2 uppercase tracking-widest">Смотреть на 2ГИС</p>
               </div>
            </div>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold rounded flex items-center justify-center">
              <Plane className="text-luxury-black w-5 h-5" />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight uppercase">АВИАКАССА TOK<span className="text-gold">MOK</span> PREMIUM</span>
          </div>
          
          <p className="text-white/30 text-sm">
            © 2024 АВИАКАССА TOKMOK PREMIUM. Все права защищены. Лицензия №12345-А.
          </p>

          <div className="flex gap-6">
            <a href="https://www.instagram.com/kyrgyzkyzysarykyz" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-gold transition-colors">Instagram</a>
            <a href="#" className="text-white/50 hover:text-gold transition-colors">Facebook</a>
            <a href="#" className="text-white/50 hover:text-gold transition-colors">TikTok</a>
          </div>
        </div>
      </footer>
      <ChatBot />
    </div>
  );
}
