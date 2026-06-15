import { useState } from 'react';
import { Sparkles, ChevronRight, Check, Briefcase, Target, Mail, ArrowRight, Loader2, Lock, User } from 'lucide-react';

const ProductLeadMagnet = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [wizardData, setWizardData] = useState({
    name: '',
    expertise: '',
    niche: '',
  });

  const handleInitialGen = () => {
    if (!wizardData.name || !wizardData.expertise || !wizardData.niche) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, ...wizardData, source: 'product-forge-teaser' }),
      });
      setStep(3);
    } catch (err) {
      console.error("Failed to save lead:", err);
      // Still show success for demo purposes if backend fails
      setStep(3);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-inter flex flex-col items-center justify-center p-6 overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 blur-[100px] -z-10"></div>

      <div className="max-w-2xl w-full">
        {step === 1 && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center space-x-2 bg-brand-primary/10 border border-brand-primary/20 px-4 py-2 rounded-full">
                <Sparkles size={14} className="text-brand-primary" />
                <span className="text-brand-primary text-[10px] font-black uppercase tracking-widest">Product Architect Preview</span>
              </div>
              <h1 className="text-5xl font-black tracking-tight leading-[1.1]">
                Turn your expertise into a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-600">High-Ticket Offer.</span>
              </h1>
              <p className="text-slate-500 font-medium">Architect your digital product in seconds. No login required.</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-10 rounded-[2.5rem] space-y-8 shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-2xl"></div>
               
               <div className="space-y-6 relative z-10">
                  <div className="space-y-3">
                     <div className="flex items-center space-x-3 text-brand-primary">
                        <User size={18} />
                        <label className="text-[10px] font-black uppercase tracking-widest">What is your name?</label>
                     </div>
                     <input 
                      type="text" 
                      placeholder="Your name"
                      value={wizardData.name}
                      onChange={(e) => setWizardData({...wizardData, name: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-2xl p-5 text-slate-900 font-bold focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all placeholder:text-slate-200"
                    />
                  </div>

                  <div className="space-y-3">
                     <div className="flex items-center space-x-3 text-brand-primary">
                        <Briefcase size={18} />
                        <label className="text-[10px] font-black uppercase tracking-widest">What is your area of expertise?</label>
                     </div>
                     <input 
                      type="text" 
                      placeholder="e.g. Operational Scaling, Fitness Coaching..."
                      value={wizardData.expertise}
                      onChange={(e) => setWizardData({...wizardData, expertise: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-2xl p-5 text-slate-900 font-bold focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all placeholder:text-slate-200"
                    />
                  </div>

                  <div className="space-y-3">
                     <div className="flex items-center space-x-3 text-brand-primary">
                        <Target size={18} />
                        <label className="text-[10px] font-black uppercase tracking-widest">Who is your ideal niche?</label>
                     </div>
                     <input 
                      type="text" 
                      placeholder="e.g. Women Founders, Busy Executives..."
                      value={wizardData.niche}
                      onChange={(e) => setWizardData({...wizardData, niche: e.target.value})}
                      className="w-full bg-white border border-slate-200 rounded-2xl p-5 text-slate-900 font-bold focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all placeholder:text-slate-200"
                    />
                  </div>
               </div>

               <button 
                onClick={handleInitialGen}
                disabled={!wizardData.expertise || !wizardData.niche || loading}
                className="w-full bg-brand-primary text-white py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-brand-primary/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-30 flex items-center justify-center"
               >
                 {loading ? <Loader2 className="animate-spin mr-2" size={20} /> : "Architect My Offer"}
                 {!loading && <ChevronRight size={20} className="ml-2" />}
               </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="text-center space-y-4">
               <h2 className="text-3xl font-black text-slate-900">Architected Outline for <span className="text-brand-primary">{wizardData.niche}</span></h2>
               <p className="text-slate-500 text-sm">Based on your expertise in {wizardData.expertise}, Aria has generated this partial roadmap.</p>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-xl">
               <div className="p-8 border-b border-slate-100 bg-white flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                     <div className="w-8 h-8 bg-brand-primary/20 rounded-lg flex items-center justify-center text-brand-primary"><Sparkles size={16} /></div>
                     <span className="font-black text-xs uppercase tracking-widest text-slate-900">Offer Roadmap: The {wizardData.expertise} Accelerator</span>
                  </div>
                  <span className="text-[10px] font-black bg-slate-100 px-3 py-1 rounded-full uppercase tracking-widest text-slate-400">Preview View</span>
               </div>
               
               <div className="p-10 space-y-6">
                  <div className="flex items-start space-x-4">
                     <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center text-xs font-bold mt-1">1</div>
                     <div className="space-y-1">
                        <p className="font-bold text-slate-900">The Foundation Audit</p>
                        <p className="text-sm text-slate-500 leading-relaxed">Deconstruct current {wizardData.expertise} bottlenecks and identify the primary scale-blocker for {wizardData.niche}.</p>
                     </div>
                  </div>

                  <div className="flex items-start space-x-4">
                     <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center text-xs font-bold mt-1">2</div>
                     <div className="space-y-1">
                        <p className="font-bold text-slate-900">System Architecture</p>
                        <p className="text-sm text-slate-500 leading-relaxed">Implementation of the first automated workflow tailored to your specific results.</p>
                     </div>
                  </div>

                  <div className="relative">
                     <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent z-10"></div>
                     <div className="blur-sm space-y-6">
                        <div className="flex items-start space-x-4">
                           <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-300 flex items-center justify-center text-xs font-bold mt-1">3</div>
                           <div className="space-y-1">
                              <p className="font-bold text-slate-300">Locked Content</p>
                              <p className="text-sm text-slate-200">This module contains advanced strategies for growth and expansion.</p>
                           </div>
                        </div>
                        <div className="flex items-start space-x-4">
                           <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-300 flex items-center justify-center text-xs font-bold mt-1">4</div>
                           <div className="space-y-1">
                              <p className="font-bold text-slate-300">Locked Content</p>
                              <p className="text-sm text-slate-200">The final phase of the accelerator roadmap.</p>
                           </div>
                        </div>
                     </div>
                     
                     <div className="absolute inset-0 flex items-center justify-center z-20">
                        <div className="bg-white/80 backdrop-blur-xl border border-slate-100 p-8 rounded-3xl max-w-sm w-full shadow-2xl text-center space-y-6">
                           <div className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-brand-primary/40">
                              <Lock size={20} className="text-white" />
                           </div>
                           <div className="space-y-2">
                              <h4 className="font-black text-lg text-slate-900">Unlock the Full Roadmap</h4>
                              <p className="text-xs text-slate-500 font-medium">We'll send the complete 4-week product architect outline and a scaling checklist to your inbox.</p>
                           </div>
                           <form onSubmit={handleLeadSubmit} className="space-y-4">
                              <div className="relative group">
                                 <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-primary transition-colors" />
                                 <input 
                                    type="email" 
                                    required
                                    placeholder="Your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all"
                                 />
                              </div>
                              <button 
                                 type="submit"
                                 disabled={loading}
                                 className="w-full bg-brand-primary text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl hover:opacity-90 active:scale-95 transition-all flex items-center justify-center"
                              >
                                 {loading ? <Loader2 className="animate-spin mr-2" size={16} /> : "Send Full Outline"}
                                 {!loading && <ArrowRight size={16} className="ml-2" />}
                              </button>
                           </form>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-8 animate-in fade-in zoom-in-95 duration-700">
             <div className="w-24 h-24 bg-green-500/20 border border-green-500/30 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl shadow-green-500/10">
                <Check size={48} className="text-green-500" />
             </div>
             <div className="space-y-4">
                <h2 className="text-4xl font-black tracking-tight text-slate-900">Check your inbox!</h2>
                <p className="text-slate-500 font-medium leading-relaxed max-w-md mx-auto">
                   Aria is finalizing your custom {wizardData.expertise} roadmap. You'll receive the PDF outline and a bonus Launch Blueprint in the next 2 minutes.
                </p>
             </div>
             <div className="pt-6">
                <button 
                  onClick={() => window.location.href = "/"}
                  className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-xl"
                >
                  Return to SheScale AI
                </button>
             </div>
             <p className="text-[10px] font-black text-slate-200 uppercase tracking-[0.4em]">Ready to scale faster? Check out the Elite Sprint.</p>
          </div>
        )}
      </div>
      
      {/* Footer Branding */}
      <div className="mt-20 flex items-center space-x-4 opacity-20">
         <img src="/favicon.svg" alt="SheScale" className="h-8 w-8 grayscale" />
         <div className="w-px h-6 bg-slate-300"></div>
         <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900">Built by SheScale AI</span>
      </div>
    </div>
  );
};

export default ProductLeadMagnet;
