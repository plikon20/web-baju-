import React, { useState, useEffect, useRef } from 'react';
import { Send, Check, MessageSquare, Search, Sparkles, User, MapPin, Store, HelpCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatSession, Message, Product } from '../types';
import { INITIAL_CHATS } from '../data';

interface ChatViewProps {
  products: Product[];
  activeProductContext?: Product | null;
  onClearProductContext?: () => void;
  onSelectProduct: (product: Product) => void;
}

export default function ChatView({
  products,
  activeProductContext,
  onClearProductContext,
  onSelectProduct
}: ChatViewProps) {
  const [sessions, setSessions] = useState<ChatSession[]>(INITIAL_CHATS);
  const [selectedSessionId, setSelectedSessionId] = useState<string>(INITIAL_CHATS[0]?.id || 'c1');
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeSession = sessions.find(s => s.id === selectedSessionId) || sessions[0];

  // Scroll to bottom whenever messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeSession?.messages, isTyping]);

  // Handle item specific context chat opening
  useEffect(() => {
    if (activeProductContext) {
      // Find or create chat session for this product's seller
      const existingSession = sessions.find(s => s.sellerName.includes(activeProductContext.sellerName));
      
      const welcomeMsg: Message = {
        id: 'ctx-msg-' + Date.now(),
        sender: 'seller',
        text: `Halo Kak! Ada yang bisa kami bantu mengenai produk premium "${activeProductContext.name}" kami? Ukuran ${activeProductContext.sizes.join(', ')} ready stock melimpah lho!`,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        productId: activeProductContext.id
      };

      if (existingSession) {
        // Switch to existing session and append contextual greeting
        setSelectedSessionId(existingSession.id);
        const updated = sessions.map(s => {
          if (s.id === existingSession.id) {
            return {
              ...s,
              messages: [...s.messages, welcomeMsg],
              lastMessage: welcomeMsg.text,
              timestamp: welcomeMsg.timestamp
            };
          }
          return s;
        });
        setSessions(updated);
      } else {
        // Create new session
        const newSessionId = 'c-' + Date.now();
        const newSessionObj: ChatSession = {
          id: newSessionId,
          sellerName: `${activeProductContext.sellerName} (Owner)`,
          lastMessage: welcomeMsg.text,
          timestamp: welcomeMsg.timestamp,
          messages: [welcomeMsg],
          unread: false
        };
        setSessions([newSessionObj, ...sessions]);
        setSelectedSessionId(newSessionId);
      }
    }
  }, [activeProductContext]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: 'm-user-' + Date.now(),
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      productId: activeProductContext?.id || undefined
    };

    const currentText = inputText;
    setInputText('');

    // Append user message
    const updatedSessions = sessions.map(s => {
      if (s.id === selectedSessionId) {
        return {
          ...s,
          messages: [...s.messages, userMsg],
          lastMessage: userMsg.text,
          timestamp: userMsg.timestamp,
          unread: false
        };
      }
      return s;
    });
    setSessions(updatedSessions);

    // Simulate Smart Seller Auto-Reply bot response based on trigger words
    setIsTyping(true);

    setTimeout(() => {
      let replyText = 'Terima kasih atas pesannya Kak! Tim Customer Service E-Commerce kami akan membalas pesan Anda sesegera mungkin ya.';
      
      const lower = currentText.toLowerCase();
      if (lower.includes('ready') || lower.includes('stok') || lower.includes('ada')) {
        replyText = 'Ready stock tebal tegap sekali Kak! Semua varian baju yang bisa di-klik di katalog siap langsung dikemas sore harian ini juga.';
      } else if (lower.includes('ukuran') || lower.includes('size') || lower.includes('muat') || lower.includes('berat')) {
        replyText = 'Untuk kaos oversized direkomendasikan Size M untuk BB 50-65kg, Size L untuk BB 65-78kg, dan XL untuk BB 78-95kg ya Kak agar fitnya premium.';
      } else if (lower.includes('kirim') || lower.includes('ongkir') || lower.includes('kurir')) {
        replyText = 'Pesanan sebelum jam 17:00 WIB otomatis dikirim harian ini juga menggunakan SiCepat atau JNE YES! Ada promo subsidi ongkir Rp20.000!';
      } else if (lower.includes('bahan') || lower.includes('tebal') || lower.includes('linen')) {
        replyText = 'Bahan kaos we menggunakan katun heavyweight 20s (tebal adem tegak), sedangkan celana panjang memakai bahan Serat Linen Rami Premium super sejuk.';
      } else if (lower.includes('alamat') || lower.includes('toko') || lower.includes('lokasi')) {
        replyText = 'Butik Atelier Threads dan Loom & Thread kami berpusat di kota Bandung & Jakarta Selatan Kak! Tapi kami melayani pengiriman kilat ke seluruh Indonesia.';
      }

      const botReply: Message = {
        id: 'm-bot-' + Date.now(),
        sender: 'seller',
        text: replyText,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };

      const finalSessions = updatedSessions.map(s => {
        if (s.id === selectedSessionId) {
          return {
            ...s,
            messages: [...s.messages, botReply],
            lastMessage: botReply.text,
            timestamp: botReply.timestamp
          };
        }
        return s;
      });
      
      setSessions(finalSessions);
      setIsTyping(false);
      
      // Clean context trigger
      if (onClearProductContext) {
        onClearProductContext();
      }
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
      
      {/* Outer Layout Card 2 Columns */}
      <div className="bg-white/40 border border-white/55 backdrop-blur-md rounded-3xl shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[75vh] min-h-[550px]">
        
        {/* Left Column: Sessions List (4 cols) */}
        <div className="md:col-span-4 border-r border-white/33 flex flex-col h-full bg-white/10">
          
          {/* List Header Search */}
          <div className="p-4 border-b border-white/33 bg-white/20 backdrop-blur-xs">
            <h2 className="font-extrabold text-sm text-slate-800 flex items-center gap-2">
              <MessageSquare size={16} className="text-indigo-600" /> Chat Pelanggan
            </h2>
            <div className="relative mt-2">
              <input
                type="text"
                placeholder="Cari toko atau seller..."
                className="w-full text-xs pl-8 pr-3 py-1.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-800 placeholder-slate-400"
              />
              <Search className="absolute left-2.5 top-2.5 text-gray-400" size={12} />
            </div>
          </div>

          {/* Active Sessions Lists scroll */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
            {sessions.map((sess) => (
              <div
                key={sess.id}
                onClick={() => {
                  setSelectedSessionId(sess.id);
                  // Mark as read
                  setSessions(sessions.map(s => s.id === sess.id ? { ...s, unread: false } : s));
                }}
                className={`flex gap-3 p-3 rounded-2xl cursor-pointer transition-all ${
                  selectedSessionId === sess.id 
                    ? 'bg-indigo-50/70 border border-indigo-250/60 shadow-sm' 
                    : 'border border-transparent hover:bg-white/40 bg-white/20'
                }`}
              >
                {/* Store Avatar */}
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-xs shrink-0 ${
                  selectedSessionId === sess.id ? 'bg-indigo-500 text-white' : 'bg-white/60 text-slate-500 border border-white/50'
                }`}>
                  {sess.sellerName.substring(0, 2)}
                </div>

                <div className="flex-1 min-w-0 font-sans text-xs flex flex-col justify-between text-left">
                  <div className="flex justify-between items-baseline">
                    <h4 className={`font-bold truncate max-w-[120px] ${sess.unread ? 'text-slate-900 font-extrabold' : 'text-slate-700'}`}>
                      {sess.sellerName}
                    </h4>
                    <span className="text-[9px] text-slate-400 font-bold font-mono">{sess.timestamp}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 truncate mt-0.5 leading-tight font-medium">
                    {sess.lastMessage}
                  </p>
                </div>

                {sess.unread && (
                  <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full shrink-0 self-center border-2 border-white animate-pulse" />
                )}
              </div>
            ))}
          </div>

        </div>

        {/* Right Column: Chat screen panel details (8 cols) */}
        <div className="md:col-span-8 flex flex-col h-full bg-white/10 backdrop-blur-xs">
          
          {/* Active Chat Header */}
          <div className="p-4 bg-white/30 border-b border-white/33 flex justify-between items-center relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs border border-indigo-200">
                {activeSession?.sellerName.substring(0, 2)}
              </div>
              <div className="text-left">
                <h3 className="font-extrabold text-xs text-slate-800 leading-none">
                  {activeSession?.sellerName}
                </h3>
                <span className="text-[9px] text-indigo-600 font-bold flex items-center gap-0.5 mt-1">
                  <Sparkles size={8} /> Online • Fast Assistant
                </span>
              </div>
            </div>

            {/* Quick help button */}
            <div className="flex items-center gap-2">
              <HelpCircle size={16} className="text-slate-400 hover:text-indigo-550 cursor-pointer" />
            </div>
          </div>

          {/* Messages Scroll Panel Container */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            
            {/* Context Clothing Product Box (if attached in active message) */}
            {activeProductContext && (
              <div className="bg-indigo-50/50 border border-indigo-100/50 p-3.5 rounded-2xl flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center gap-2.5">
                  <img 
                    src={activeProductContext.image} 
                    alt={activeProductContext.name} 
                    referrerPolicy="no-referrer"
                    className="w-10 h-12 object-cover rounded-xl bg-white border border-indigo-100" 
                  />
                  <div className="text-left">
                    <p className="text-[8px] font-bold text-indigo-600 tracking-wider uppercase font-mono">Tanya Tentang Produk</p>
                    <p className="text-xs font-bold text-slate-800 truncate line-clamp-1 max-w-[180px]">{activeProductContext.name}</p>
                    <p className="text-[10px] font-bold text-slate-600">Rp {activeProductContext.price.toLocaleString('id-ID')}</p>
                  </div>
                </div>
                
                <div className="flex gap-1.5 shrink-0">
                  <button 
                    onClick={() => onSelectProduct(activeProductContext)}
                    className="text-[9px] font-bold bg-white text-indigo-600 border border-indigo-200 px-2.5 py-1.5 rounded-lg hover:bg-indigo-50 cursor-pointer"
                  >
                    Detail Baju
                  </button>
                  <button 
                    onClick={onClearProductContext}
                    className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                    title="Batal"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Messages Bubbles Map */}
            {activeSession?.messages.map((msg) => {
              const isMe = msg.sender === 'user';
              
              // Find linked product context within text
              const linkedProduct = msg.productId ? products.find(p => p.id === msg.productId) : null;

              return (
                <div 
                  key={msg.id}
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-fade-in`}
                >
                  <div className={`max-w-[70%] flex flex-col gap-1`}>
                    
                    {/* Inner bubble text block */}
                    <div className={`p-3.5 rounded-2xl text-xs leading-relaxed font-sans shadow-2xs text-left ${
                      isMe 
                        ? 'bg-indigo-550 text-white rounded-tr-none' 
                        : 'bg-white/75 text-slate-700 border border-white/50 rounded-tl-none backdrop-blur-xs'
                    }`}>
                      {/* Attached micro product summary */}
                      {linkedProduct && (
                        <div className="mb-2 p-2 bg-black/10 rounded-xl flex items-center gap-2">
                          <img src={linkedProduct.image} alt="" className="w-6 h-8 object-cover rounded-md" />
                          <span className="truncate font-semibold text-[10px] text-white">Item: {linkedProduct.name}</span>
                        </div>
                      )}
                      
                      <p>{msg.text}</p>
                    </div>

                    {/* Timestamp & feedback visual indicators */}
                    <span className={`text-[8px] text-slate-400 px-1 font-mono flex items-center gap-0.5 ${isMe ? 'justify-end' : 'justify-start'}`}>
                      {msg.timestamp}
                      {isMe && <Check size={8} className="text-indigo-500" />}
                    </span>

                  </div>
                </div>
              );
            })}

            {/* Simulated typing status */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/70 p-3.5 rounded-2xl border border-white/40 rounded-tl-none text-xs flex items-center gap-1.5 backdrop-blur-xs">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce shrink-0" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s] shrink-0" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s] shrink-0" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies shortcut triggers to assist user inquiries without tedious typing */}
          <div className="px-4 py-2 border-t border-white/23 bg-white/25 overflow-x-auto hide-scrollbar whitespace-nowrap flex gap-1.5 shrink-0 backdrop-blur-xs">
            {[
              'Apakah stok barang ready?',
              'Bahan kain pakaiannya tebal?',
              'BB 70kg disarankan pakai ukuran apa?',
              'Bisa dikirim harian ini juga?'
            ].map((shortcut) => (
              <button
                key={shortcut}
                onClick={() => setInputText(shortcut)}
                className="text-[10px] bg-white/45 text-slate-650 px-3 py-1.5 rounded-full border border-white/60 hover:border-indigo-300 hover:bg-indigo-50/40 whitespace-nowrap transition-colors cursor-pointer"
              >
                {shortcut}
              </button>
            ))}
          </div>

          {/* Input text box control container form */}
          <form 
            onSubmit={handleSendMessage}
            className="p-3.5 border-t border-white/23 bg-white/30 backdrop-blur-xs flex gap-2 relative"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Tulis pesan ke Penjual Pakaian..."
              className="flex-1 text-xs px-4 py-2.5 bg-white/50 border border-white/60 rounded-xl focus:border-indigo-400 focus:outline-hidden text-slate-800 placeholder-slate-400 font-medium"
            />
            <button
              type="submit"
              className="px-4.5 bg-gradient-to-r from-indigo-550 to-indigo-650 text-white rounded-xl flex items-center justify-center transition-transform active:scale-95 shadow-xs border-0 cursor-pointer"
            >
              <Send size={14} />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
