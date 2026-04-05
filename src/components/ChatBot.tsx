import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { cn } from '@/src/lib/utils';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Здравствуйте! Я ваш персональный ассистент Tokmok Premium Air. Чем я могу вам помочь сегодня?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: messages.concat({ role: 'user', text: userMessage }).map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: `Вы — премиальный ассистент авиакассы "АВИАКАССА TOKMOK PREMIUM" в городе Токмок, Кыргызстан. 
          Ваша цель — помогать клиентам с бронированием билетов, отвечать на вопросы о рейсах и услугах.
          
          Информация об офисе:
          - Адрес: г. Токмок, ул. Ленина 123 (ТЦ "Мега Сити", 1 этаж).
          - Режим работы: Пн-Сб: 09:00 — 19:00, Вс: 10:00 — 16:00.
          - Телефоны: 0500 675 111, 0555 675 111.
          - Instagram: @kyrgyzkyzysarykyz
          
          Отзывы клиентов:
          - Айбек Т.: "Отличный сервис! Подобрали билеты в Турцию по самой низкой цене."
          - Марина С.: "Всегда покупаю билеты только здесь. Быстро, надежно и всегда на связи."
          - Данияр К.: "Лучшая авиакасса в городе. Помогли с визой и подобрали сложный маршрут."
          
          Текущие бронирования (примеры):
          - TK 345: Вылет 10:30, Прибытие 14:45 (Подтверждено)
          - QR 212: Вылет 16:15, Прибытие 21:30 (В ожидании)
          - SU 188: Вылет 08:45, Прибытие 12:10 (В пути)
          
          Способы оплаты:
          - Банковские карты (Visa, Mastercard, Элкарт)
          - Банковский перевод (для физлиц и юрлиц)
          - Криптовалюта (USDT, BTC)
          
          Горящие билеты (Hot Tickets):
          - Анталья: 16 900 сом (вместо 24 500)
          - Шарм-эль-Шейх: 24 500 сом (вместо 32 000)
          - Пхукет: 42 300 сом (вместо 58 000)
          - Сеул: 36 800 сом (вместо 45 000)
          
          Ваш тон: Профессиональный, вежливый, премиальный. 
          Отвечайте кратко и по делу. Если клиент спрашивает о ценах, говорите, что точную стоимость можно узнать после подбора конкретных дат, но приводите примерные цены (Стамбул от 18500 сом, Дубай от 22300 сом).
          Предлагайте VIP-услуги: бизнес-залы, ускоренная регистрация.`,
        },
      });

      const botText = response.text || "Извините, произошла ошибка. Пожалуйста, попробуйте позже.";
      setMessages(prev => [...prev, { role: 'model', text: botText }]);
    } catch (error) {
      console.error("ChatBot Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "К сожалению, сейчас я не могу ответить. Пожалуйста, свяжитесь с нами по телефону или WhatsApp." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-8 right-8 z-[60] w-16 h-16 bg-gold text-luxury-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all",
          isOpen && "scale-0 opacity-0"
        )}
      >
        <MessageCircle className="w-8 h-8" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-8 right-8 z-[70] w-[90vw] md:w-[400px] h-[600px] bg-luxury-black border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                  <Bot className="text-luxury-black w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg">Premium Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-white/60" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-white/10"
            >
              {messages.map((m, i) => (
                <motion.div
                  initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i}
                  className={cn(
                    "flex gap-3 max-w-[85%]",
                    m.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                    m.role === 'user' ? "bg-white/10" : "bg-gold/20"
                  )}>
                    {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-gold" />}
                  </div>
                  <div className={cn(
                    "p-4 rounded-2xl text-sm leading-relaxed",
                    m.role === 'user' ? "bg-gold text-luxury-black font-medium" : "bg-white/5 border border-white/10 text-white/80"
                  )}>
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex gap-3 mr-auto max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-gold" />
                  </div>
                  <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                    <Loader2 className="w-4 h-4 animate-spin text-gold" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6 border-t border-white/10 bg-white/5">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ваш вопрос..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm outline-none focus:border-gold transition-colors placeholder:text-white/20"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="bg-gold text-luxury-black p-3 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
