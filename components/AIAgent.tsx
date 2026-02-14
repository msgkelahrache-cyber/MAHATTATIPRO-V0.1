
import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User as UserIcon, Loader2, MessageSquare, ShieldCheck, Zap, Key } from 'lucide-react';
import { askGlobalAssistant } from '../services/geminiService';
import { User } from '../types';

interface AIAgentProps {
  user: User;
  activeTab: string;
}

const AIAgent: React.FC<AIAgentProps> = ({ user, activeTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot' | 'system', content: string }[]>([
    { role: 'bot', content: `Bonjour ${user.name} ! Je suis votre copilote Mahattati. Comment puis-je vous aider aujourd'hui ?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOpenKeySelector = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setMessages(prev => [...prev, { role: 'system', content: "Tentative de reconnexion avec la nouvelle clé... Posez à nouveau votre question." }]);
    }
  };

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const userMessage = text.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const response = await askGlobalAssistant(userMessage, { 
      tab: activeTab, 
      userName: user.name, 
      role: user.role 
    });

    if (response === "QUOTA_EXHAUSTED") {
      setMessages(prev => [...prev, { 
        role: 'bot', 
        content: "Désolé, le quota de requêtes partagé pour l'IA est actuellement épuisé. Pour continuer à utiliser l'assistant sans interruption, vous pouvez utiliser votre propre clé API Google Cloud." 
      }]);
    } else {
      setMessages(prev => [...prev, { role: 'bot', content: response }]);
    }
    setIsLoading(false);
  };

  const suggestions = [
    { label: "Article 145 CGI", query: "Expliquez-moi l'article 145 du CGI pour ma station." },
    { label: "Clôturer mon shift", query: "Comment faire une clôture de shift sans erreur ?" },
    { label: "Vérifier la TVA", query: "Quels sont les taux de TVA applicables en 2026 ?" },
  ];

  const lastMessageIsQuota = messages.length > 0 && messages[messages.length - 1].content.includes("quota");

  return (
    <div className="fixed bottom-24 right-6 lg:bottom-10 lg:right-10 z-[500] no-print">
      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[90vw] md:w-96 h-[600px] bg-white rounded-[3rem] shadow-2xl border border-slate-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-6 duration-300">
          {/* Header */}
          <div className="p-6 bg-slate-900 text-white flex justify-between items-center relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 p-4 opacity-10"><Zap size={100} /></div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="bg-indigo-600 p-2.5 rounded-2xl shadow-xl shadow-indigo-500/20">
                <Sparkles size={20} className="text-white" />
              </div>
              <div className="overflow-hidden">
                <h3 className="text-[10px] font-black uppercase italic tracking-tighter leading-tight">Mahattati Pilot • مساعد محطتي</h3>
                <p className="text-[8px] font-black text-indigo-400 uppercase tracking-widest mt-0.5 truncate">ⴰⵎⵉⴷⴷⴰⵡ ⵏ ⵎⴰⵃⴰⵜⴰⵜⵉ</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">Connecté • v 0.1</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all relative z-10"><X size={20} /></button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar bg-slate-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}>
                <div className={`max-w-[85%] p-5 rounded-[2rem] text-xs font-bold leading-relaxed shadow-sm ${
                  m.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : m.role === 'system'
                  ? 'bg-slate-200 text-slate-500 text-[10px] text-center italic w-full'
                  : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                }`}>
                  {m.content}
                  {m.role === 'bot' && m.content.includes("quota") && (
                    <button 
                      onClick={handleOpenKeySelector}
                      className="mt-4 w-full bg-indigo-600 text-white py-3 rounded-xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all"
                    >
                      <Key size={14} /> Utiliser ma propre clé
                    </button>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start animate-in fade-in">
                <div className="bg-white border border-slate-100 p-5 rounded-[2rem] rounded-tl-none shadow-sm flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Réflexion...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer & Suggestions */}
          <div className="p-6 bg-white border-t border-slate-100 shrink-0">
            {messages.length < 3 && !isLoading && (
              <div className="flex flex-wrap gap-2 mb-4">
                {suggestions.map((s, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleSend(s.query)}
                    className="text-[9px] font-black uppercase tracking-widest px-3 py-2 bg-slate-100 text-slate-500 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-transparent hover:border-indigo-100"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="relative"
            >
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Posez votre question..."
                className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold text-sm focus:ring-4 focus:ring-indigo-500/5 transition-all"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition-all active:scale-90 disabled:opacity-30"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`group relative p-4 rounded-full shadow-2xl transition-all duration-500 hover:scale-110 active:scale-90 ${
          isOpen ? 'bg-rose-500 rotate-90' : 'bg-slate-900'
        }`}
      >
        <div className="absolute inset-0 rounded-full bg-indigo-500 animate-ping opacity-20 group-hover:opacity-40"></div>
        {isOpen ? <X className="text-white w-8 h-8" /> : <Bot className="text-white w-8 h-8" />}
        {!isOpen && (
          <div className="absolute bottom-full right-0 mb-4 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
            Mahattati Pilot <span className="text-indigo-400 ml-1">Connecté</span>
          </div>
        )}
      </button>
    </div>
  );
};

export default AIAgent;
