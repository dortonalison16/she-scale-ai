import { useState, useEffect } from 'react';
import { Send, User, Bot, TrendingUp, Zap, Loader2, Sparkles, Target } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'aria';
  content: string;
  timestamp: Date;
}

interface TrendBrief {
  content: string;
  top_trends: string; // JSON string
}

const API_BASE = '/api';

const AriaCoach = () => {
  const [user, setUser] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'aria',
      content: "Hello! I'm Aria, your SheScale AI Business Coach. How can I help you scale your business today? We can talk about strategy, marketing, or your operations.",
      timestamp: new Date(),
    }
  ]);

  useEffect(() => {
    fetch('/api/users/me')
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);

  const [input, setInput] = useState('');
  const [selectedMode, setSelectedMode] = useState('CEO Consulting');
  const modes = ['Ads', 'Scripts', 'CEO Consulting', 'Marketing Strategy'];
  const [trendBrief, setTrendBrief] = useState<TrendBrief | null>(null);
  const [loadingTrends, setLoadingTrends] = useState(true);
  const [context, setContext] = useState<any>({});
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    fetchTrendBrief();
  }, []);

  const fetchTrendBrief = async () => {
    try {
      const res = await fetch(`${API_BASE}/trends/brief`);
      if (res.ok) {
        const data = await res.json();
        setTrendBrief(data);
      }
    } catch (err) {
      console.error("Failed to fetch trends:", err);
    } finally {
      setLoadingTrends(false);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    const currentInput = input.toLowerCase();
    setInput('');

    // Upgrade Triggers for Engine Tier
    if (user?.tier === 'Engine' && (currentInput.includes('audit') || currentInput.includes('mastermind') || currentInput.includes('review my'))) {
       setIsTyping(true);
       setTimeout(() => {
          const ariaMsg: Message = {
            id: Date.now().toString(),
            role: 'aria',
            content: "I'd love to perform a deep-dive audit for you! However, my Mastermind-level scaling audits and asset reviews are exclusive to our Elite Sprint and Scale Mastermind members. Would you like to see how upgrading can help you launch and scale faster?",
            timestamp: new Date(),
          };
          setMessages([...newMessages, ariaMsg]);
          setIsTyping(false);
       }, 1500);
       return;
    }

    setIsTyping(true);

    try {
      const res = await fetch(`${API_BASE}/aria/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput, context, mode: selectedMode }),
      });
      
      if (res.ok) {
        const data = await res.json();
        const ariaMsg: Message = {
          id: Date.now().toString(),
          role: 'aria',
          content: data.content,
          timestamp: new Date(),
        };
        setMessages([...newMessages, ariaMsg]);
        if (data.context) {
          setContext(data.context);
        }
      }
    } catch (err) {
      console.error("Failed to get Aria response:", err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 h-[calc(100vh-12rem)] animate-in fade-in duration-500">
      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-brand-bg-soft shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary to-[#9D00CC]"></div>
        
        {/* Header */}
        <div className="p-6 border-b border-brand-bg-soft bg-white/50 backdrop-blur-md flex items-center justify-between relative z-10">
          <div className="flex items-center">
            <div className={`w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-primary/20 rotate-3 transition-transform ${isTyping ? 'animate-aria-pulse' : ''}`}>
              <Bot size={28} />
            </div>
            <div className="ml-4">
              <h2 className="font-black text-lg text-brand-charcoal uppercase tracking-tighter">Aria <span className="text-brand-primary">Coach</span></h2>
              <p className="text-[10px] text-brand-secondary font-black flex items-center uppercase tracking-[0.2em]">
                <span className={`w-2 h-2 bg-brand-primary rounded-full mr-2 ${isTyping ? 'animate-ping' : 'animate-pulse'}`}></span>
                {isTyping ? 'Analyzing Strategy...' : 'Intelligence Active'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
             {/* Mode Selector */}
             <div className="flex bg-brand-bg-soft/50 p-1 rounded-xl border border-brand-bg-soft shadow-inner">
                {modes.map(mode => (
                   <button 
                    key={mode}
                    onClick={() => setSelectedMode(mode)}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${selectedMode === mode ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-secondary hover:text-brand-charcoal'}`}
                   >
                      {mode}
                   </button>
                ))}
             </div>
             <div className="px-3 py-1.5 bg-brand-bg-soft rounded-lg text-[9px] font-black uppercase tracking-widest text-brand-secondary">V2.4.1 Intel</div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-gradient-to-b from-brand-bg-soft/20 to-transparent">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end`}>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border ${
                  msg.role === 'user' ? 'bg-brand-bg-soft border-brand-bg-soft ml-4' : 'bg-brand-primary border-brand-primary text-white mr-4'
                }`}>
                  {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                </div>
                <div className={`p-6 rounded-3xl shadow-sm leading-relaxed font-medium text-sm ${
                  msg.role === 'user' 
                    ? 'bg-brand-bg-soft text-brand-charcoal rounded-br-none' 
                    : 'bg-white text-brand-charcoal border border-brand-bg-soft rounded-bl-none'
                }`}>
                  {msg.content}
                  <p className={`text-[9px] mt-4 font-black uppercase tracking-widest opacity-40 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
               <div className="flex flex-row items-center space-x-2 bg-brand-primary/5 p-5 rounded-3xl border border-brand-primary/10">
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce [animation-delay:-.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce [animation-delay:-.5s]"></div>
               </div>
            </div>
          )}
          
          <div className="pt-4 border-t border-brand-bg-soft/30">
            <p className="text-[10px] text-brand-secondary font-medium leading-relaxed italic text-center opacity-60">
              "Aria is an AI strategist. While my logic is based on elite business frameworks, I can make mistakes. Please verify critical facts and financial projections."
            </p>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-8 border-t border-brand-bg-soft bg-white/80 backdrop-blur-md">
          <form onSubmit={sendMessage} className="flex space-x-3 max-w-4xl mx-auto">
            <div className="flex-1 relative group">
               <div className="absolute inset-0 bg-brand-primary/5 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
               <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Aria about strategy, scaling, or your tech stack..."
                className="w-full relative z-10 p-4 bg-white border border-brand-bg-soft rounded-2xl focus:ring-2 focus:ring-brand-primary/20 outline-none text-brand-charcoal font-bold text-sm shadow-sm transition-all"
               />
            </div>
            <button 
              type="submit"
              className="bg-brand-primary text-white p-4 rounded-2xl hover:bg-brand-primary/90 transition-all shadow-lg shadow-brand-primary/30 disabled:opacity-50 disabled:shadow-none active:scale-95 flex-shrink-0"
              disabled={!input.trim()}
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>

      {/* Stats & Trends Sidebar */}
      <div className="w-full lg:w-96 flex flex-col gap-6 h-full overflow-y-auto custom-scrollbar pr-2">
        {/* Intelligence Brief */}
        <div className="bg-brand-charcoal text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group border border-white/5">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
             <TrendingUp size={140} />
          </div>
          <h3 className="text-xl font-black mb-8 flex items-center relative z-10 uppercase tracking-tighter">
            <Zap className="text-brand-primary mr-3 fill-brand-primary" size={20} />
            Market Pulse <span className="ml-2 text-[10px] text-white/40 tracking-[0.3em]">LIVE</span>
          </h3>
          
          {loadingTrends ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
               <Loader2 className="animate-spin text-brand-primary" size={32} />
               <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Scraping global signals...</p>
            </div>
          ) : trendBrief ? (
            <div className="space-y-8 relative z-10">
               <div className="space-y-4">
                  <p className="text-[10px] font-black text-brand-primary uppercase tracking-[0.2em]">Critical Signals</p>
                  <div className="flex flex-wrap gap-2">
                    {JSON.parse(trendBrief.top_trends).map((t: string, i: number) => (
                      <span key={i} className="px-3 py-1.5 bg-white/5 text-white/80 text-[10px] font-black rounded-lg border border-white/10 uppercase tracking-wider">
                        {t}
                      </span>
                    ))}
                  </div>
               </div>
               <div className="prose prose-invert prose-sm">
                  <div className="text-xs leading-relaxed text-white/60 font-medium whitespace-pre-wrap line-clamp-6">
                    {trendBrief.content.split('### 🔥 Trending Topics')[0]}
                  </div>
               </div>
               <button className="w-full py-4 bg-brand-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-primary/90 transition-all shadow-xl shadow-brand-primary/20">
                 Read Full Analysis
               </button>
            </div>
          ) : (
            <p className="text-sm text-white/50 py-8 text-center italic">No trend data available for today.</p>
          )}
        </div>

        {/* Growth Logic Widget */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-bg-soft shadow-xl space-y-8">
           <div className="flex items-center justify-between">
              <h3 className="font-black text-brand-charcoal uppercase tracking-widest text-[11px] flex items-center">
                 <Target size={16} className="text-brand-primary mr-3" />
                 Growth Gaps
              </h3>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
           </div>
           
           <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-brand-bg-soft/30 border border-brand-bg-soft group hover:border-brand-primary/40 transition-all cursor-pointer relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Sparkles size={12} className="text-brand-primary" />
                 </div>
                 <p className="text-[10px] font-black text-brand-primary mb-1 uppercase tracking-widest">High ROI Play</p>
                 <p className="text-sm font-black text-brand-charcoal">Psychology Sales Pages</p>
                 <p className="text-[10px] text-brand-secondary font-bold mt-1">24% lift in conversions vs average</p>
              </div>
              <div className="p-5 rounded-2xl bg-brand-bg-soft/30 border border-brand-bg-soft group hover:border-brand-primary/40 transition-all cursor-pointer relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <TrendingUp size={12} className="text-green-500" />
                 </div>
                 <p className="text-[10px] font-black text-green-500 mb-1 uppercase tracking-widest">Rising Search</p>
                 <p className="text-sm font-black text-brand-charcoal">Micro-Community Tech</p>
                 <p className="text-[10px] text-brand-secondary font-bold mt-1">Founders moving away from FB Groups</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AriaCoach;
