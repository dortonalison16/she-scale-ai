import { useState, useRef, useEffect } from 'react';
import { BrainCircuit, Search, Sparkles, Video, Camera, Share2, User, Send, Bot, Loader2, BarChart3, Target } from 'lucide-react';

interface Message {
  role: 'user' | 'aria';
  content: string;
  type?: 'analysis' | 'ideas' | 'text';
  data?: any;
}

const ContentIntelligence = () => {
  const [competitorUrl, setCompetitorUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAnalyzing]);

  const handleAnalyze = async () => {
    if (!competitorUrl) return;
    
    const userMsg = competitorUrl;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setCompetitorUrl('');
    setIsAnalyzing(true);
    
    // Simulate Aria's response sequence
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'aria', 
        content: `I've accessed the content for ${userMsg}. Running Hook Classification and Psychological Profiling...` 
      }]);
      
      setTimeout(() => {
        const analysisData = {
          hook: "Stop wasting money on tools you don't need",
          hook_type: "fear-based",
          confidence: 0.92,
          psych_profile: {
            reciprocity: 0.1,
            scarcity: 0.8,
            authority: 0.3,
            social_proof: 0.0,
            unity: 0.1
          },
          gap_analysis: {
            unused: ["reciprocity", "social_proof", "liking"],
            opportunity: "Reframe as desire-based hook. Lead with what they'll gain, not what they'll lose. Add social proof in the middle."
          }
        };

        setMessages(prev => [...prev, { 
          role: 'aria', 
          type: 'analysis',
          content: "Analysis complete. Here is the psychological breakdown of this competitor's strategy:",
          data: analysisData
        }]);

        setTimeout(() => {
          const ideas = [
            {
              title: 'RECIPROCITY — "The Free Value Hook"',
              type: 'High-Ticket Conversion Script',
              hook: '"What if you could save $500/mo with tools you already have?"',
              body: 'Showcase the 3 steps to audit tool-spend. Use B-roll of SheScale dashboard.',
              caption: 'Desire-based content converts 40% higher. Reclaiming your profit starts with the audit. 💸 #ProfitScale'
            },
            {
              title: 'AUTHORITY — "The Expert Position Hook"',
              type: 'Educational Reel',
              hook: '"After helping 50+ founders scale, I noticed one pattern in their tech stack..."',
              body: 'Focus on the "Hidden Cost" of over-complication. Slide transition from chaos to clarity.',
              caption: 'The difference between a freelancer and a CEO is a SYSTEM. Which one are you? 👇'
            }
          ];

          setMessages(prev => [...prev, { 
            role: 'aria', 
            type: 'ideas',
            content: "Based on the unused strategies I identified (Reciprocity and Social Proof), I've generated 2 high-conversion content templates for you:",
            data: ideas
          }]);
          
          setIsAnalyzing(false);
        }, 1500);
      }, 1500);
    }, 1000);
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-12rem)] flex flex-col space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-brand-charcoal tracking-tight">Content Intelligence</h2>
          <p className="text-brand-secondary font-medium mt-1">Ethically reverse-engineer competitor psychology.</p>
        </div>
        <div className="flex space-x-2">
           <div className="bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center">
              <Target size={14} className="mr-2" /> 94% Accuracy
           </div>
        </div>
      </div>

      <div className="flex-1 bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-brand-bg-soft shadow-2xl flex flex-col overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary to-[#9D00CC]"></div>
        
        {/* Chat Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth custom-scrollbar"
        >
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 max-w-md mx-auto">
               <div className="w-20 h-20 bg-brand-primary/10 rounded-[2rem] flex items-center justify-center animate-pulse border border-brand-primary/20">
                  <BrainCircuit className="text-brand-primary" size={40} />
               </div>
               <div className="space-y-2">
                  <h3 className="text-xl font-black text-brand-charcoal uppercase tracking-widest">Market Scan Protocol</h3>
                  <p className="text-brand-secondary text-sm font-medium">Input a competitor's YouTube, Instagram, or Website URL below to start the analysis.</p>
               </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
              <div className={`max-w-[80%] flex ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start`}>
                <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-sm ${msg.role === 'user' ? 'bg-brand-bg-soft ml-4' : 'bg-brand-primary mr-4'}`}>
                  {msg.role === 'user' ? <User size={18} className="text-brand-charcoal" /> : <Bot size={18} className="text-white" />}
                </div>
                
                <div className="space-y-4">
                  <div className={`p-6 rounded-3xl text-sm leading-relaxed shadow-sm font-medium ${msg.role === 'user' ? 'bg-brand-bg-soft text-brand-charcoal' : 'bg-white border border-brand-bg-soft text-brand-charcoal'}`}>
                    {msg.content}
                  </div>

                  {msg.type === 'analysis' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                       <div className="bg-white border border-brand-bg-soft p-6 rounded-3xl space-y-4 shadow-sm">
                          <div className="flex items-center justify-between">
                             <span className="text-[10px] font-black uppercase text-brand-primary tracking-widest">Hook Type</span>
                             <span className="bg-red-500/10 text-red-600 text-[10px] font-black px-2 py-0.5 rounded uppercase">{msg.data.hook_type}</span>
                          </div>
                          <p className="text-xs text-brand-charcoal font-bold italic">"{msg.data.hook}"</p>
                          <div className="space-y-2 pt-2">
                             <div className="flex justify-between text-[10px] font-black text-brand-secondary uppercase">
                                <span>Confidence</span>
                                <span>{msg.data.confidence * 100}%</span>
                             </div>
                             <div className="h-1.5 bg-brand-bg-soft rounded-full overflow-hidden">
                                <div className="h-full bg-brand-primary w-[92%]"></div>
                             </div>
                          </div>
                       </div>

                       <div className="bg-white border border-brand-bg-soft p-6 rounded-3xl space-y-4 shadow-sm">
                          <div className="text-[10px] font-black uppercase text-brand-secondary tracking-widest">Psych Profile</div>
                          <div className="space-y-3">
                             {Object.entries(msg.data.psych_profile).map(([key, val]: any) => (
                               <div key={key} className="space-y-1">
                                  <div className="flex justify-between text-[9px] font-black text-brand-secondary uppercase tracking-widest">
                                     <span>{key}</span>
                                     <span>{(val * 100).toFixed(0)}%</span>
                                  </div>
                                  <div className="h-1 bg-brand-bg-soft rounded-full overflow-hidden">
                                     <div className="h-full bg-brand-primary/40" style={{ width: `${val * 100}%` }}></div>
                                  </div>
                               </div>
                             ))}
                          </div>
                       </div>

                       <div className="md:col-span-2 bg-brand-primary/5 border border-brand-primary/10 p-6 rounded-3xl">
                          <div className="flex items-center space-x-2 mb-2 text-brand-primary">
                             <Sparkles size={16} />
                             <span className="text-[10px] font-black uppercase tracking-widest">Aria's Intelligence Overlay</span>
                          </div>
                          <p className="text-xs text-brand-charcoal leading-relaxed font-bold">
                             {msg.data.gap_analysis.opportunity}
                          </p>
                       </div>
                    </div>
                  )}

                  {msg.type === 'ideas' && (
                    <div className="space-y-6 w-full">
                       {msg.data.map((idea: any, idx: number) => (
                         <div key={idx} className="bg-white p-8 rounded-[2.5rem] space-y-6 border border-brand-bg-soft shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 blur-3xl group-hover:bg-brand-primary/10 transition-all"></div>
                            <div className="flex justify-between items-start relative z-10">
                               <div className="space-y-1">
                                  <div className="text-[9px] font-black text-brand-primary uppercase tracking-[0.2em]">{idea.type}</div>
                                  <h5 className="text-xl font-black text-brand-charcoal">{idea.title}</h5>
                               </div>
                               <div className="flex space-x-2">
                                  <button className="p-3 bg-brand-bg-soft hover:bg-brand-primary hover:text-white rounded-xl text-brand-secondary transition-all active:scale-90"><Camera size={18} /></button>
                                  <button className="p-3 bg-brand-bg-soft hover:bg-brand-primary hover:text-white rounded-xl text-brand-secondary transition-all active:scale-90"><Video size={18} /></button>
                               </div>
                            </div>
                            <div className="space-y-4 relative z-10">
                               <div className="p-4 bg-brand-bg-soft/50 rounded-2xl border border-brand-bg-soft">
                                  <div className="text-[9px] font-black text-brand-secondary uppercase mb-2">Psych Hook</div>
                                  <p className="text-base font-black text-brand-charcoal italic tracking-tight">"{idea.hook}"</p>
                               </div>
                               <div className="text-sm text-brand-secondary leading-relaxed font-medium">
                                  {idea.body}
                               </div>
                               <div className="bg-brand-bg-soft p-5 rounded-2xl border border-brand-bg-soft">
                                  <div className="text-[9px] font-black text-brand-secondary uppercase mb-3 flex items-center">
                                     <Sparkles size={12} className="mr-2 text-brand-primary" />
                                     AI Caption Prompt
                                  </div>
                                  <p className="text-[12px] text-brand-charcoal font-mono bg-white p-3 rounded-lg border border-brand-bg-soft">{idea.caption}</p>
                               </div>
                            </div>
                         </div>
                       ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isAnalyzing && (
            <div className="flex justify-start animate-in slide-in-from-bottom-2">
               <div className="max-w-[80%] flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center bg-brand-primary mr-4 shadow-lg shadow-brand-primary/20">
                    <Loader2 size={18} className="text-white animate-spin" />
                  </div>
                  <div className="p-6 rounded-3xl text-sm bg-brand-primary/5 border border-brand-primary/10 text-brand-primary font-black uppercase tracking-widest text-[10px] flex items-center">
                    Decrypting pattern language...
                  </div>
               </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-8 bg-brand-bg-soft/30 border-t border-brand-bg-soft backdrop-blur-xl">
          <div className="max-w-3xl mx-auto flex space-x-3">
            <div className="flex-1 relative group">
              <div className="absolute inset-0 bg-brand-primary/5 rounded-2xl blur-lg group-focus-within:bg-brand-primary/10 transition-all opacity-0 group-focus-within:opacity-100"></div>
              <div className="relative flex items-center bg-white border border-brand-bg-soft rounded-2xl px-4 py-1.5 focus-within:ring-2 focus-within:ring-brand-primary/20 transition-all shadow-sm">
                <Search size={18} className="text-brand-secondary mr-3" />
                <input 
                  type="text" 
                  placeholder="Paste Competitor URL (YT/IG/Web)..."
                  value={competitorUrl}
                  onChange={(e) => setCompetitorUrl(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                  className="bg-transparent border-none outline-none text-brand-charcoal text-sm font-bold w-full py-3 placeholder:text-brand-secondary/40"
                />
              </div>
            </div>
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !competitorUrl}
              className="bg-brand-primary text-white px-8 rounded-2xl font-black text-sm hover:opacity-90 transition-all flex items-center shadow-lg shadow-brand-primary/30 disabled:opacity-50 group active:scale-95"
            >
              <Send size={18} className="mr-2 group-hover:translate-x-1 transition-transform" />
              Scan
            </button>
          </div>
        </div>
      </div>
      
      {/* Visual Standards Footer */}
      <div className="flex justify-center space-x-12 text-[10px] font-black uppercase text-brand-secondary tracking-[0.4em] opacity-60">
         <div className="flex items-center"><BarChart3 size={12} className="mr-2" /> Strategic Intel</div>
         <div className="flex items-center"><Share2 size={12} className="mr-2" /> Ethical Patterning</div>
         <div className="flex items-center"><Sparkles size={12} className="mr-2" /> Cialdini Compliant</div>
      </div>
    </div>
  );
};

export default ContentIntelligence;
