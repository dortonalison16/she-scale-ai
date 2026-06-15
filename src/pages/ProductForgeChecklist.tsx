import { useState } from 'react';
import { Sparkles, Check, Mail, ArrowRight, Loader2, Download, FileText, ListChecks, Clock, Star, Users } from 'lucide-react';

const ProductForgeChecklist = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    setLoading(true);
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, source: 'product-forge-checklist' }),
      });
      setDownloaded(true);
    } catch (err) {
      setDownloaded(true);
    } finally {
      setLoading(false);
    }
  };

  const benefits = [
    { icon: Clock, text: 'Launch-ready in 48 hours' },
    { icon: ListChecks, text: '12-step product launch framework' },
    { icon: Star, text: 'Sales page psychology blocks' },
    { icon: Users, text: 'Launch day checklist included' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-inter flex flex-col items-center justify-center p-6 overflow-hidden relative">
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-brand-primary/5 blur-[150px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 blur-[120px] -z-10" />
      <div className="max-w-4xl w-full">
        {!downloaded ? (
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-brand-primary/10 border border-brand-primary/20 px-4 py-2 rounded-full">
                  <Sparkles size={14} className="text-brand-primary" />
                  <span className="text-brand-primary text-[10px] font-black uppercase tracking-widest">FREE DOWNLOAD</span>
                </div>
                <h1 className="text-5xl font-black tracking-tight leading-[1.1]">
                  The <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-600">Product Forge</span> Checklist
                </h1>
                <p className="text-lg text-slate-500 font-medium leading-relaxed">Launch your digital product in 48 hours. A step-by-step checklist used by 200+ founders.</p>
              </div>
              <div className="space-y-4">
                {benefits.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <div key={i} className="flex items-center space-x-3 text-sm font-bold text-slate-700">
                      <div className="p-1.5 bg-brand-primary/10 rounded-lg text-brand-primary"><Icon size={16} /></div>
                      <span>{b.text}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center space-x-6 text-slate-400">
                <div className="flex items-center space-x-2"><FileText size={14} /><span className="text-[10px] font-black uppercase tracking-widest">12 Pages</span></div>
                <div className="w-px h-4 bg-slate-200" />
                <div className="flex items-center space-x-2"><Download size={14} /><span className="text-[10px] font-black uppercase tracking-widest">Instant PDF</span></div>
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-10 rounded-[2.5rem] shadow-xl">
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-black text-slate-900">Get Your Free Checklist</h3>
                  <p className="text-xs text-slate-500 font-medium">Plus receive the Launch Blueprint bonus guide</p>
                </div>
                <form onSubmit={handleDownload} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Your name</label>
                    <input type="text" required placeholder="e.g. Sarah" value={name} onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-2xl p-5 text-slate-900 font-bold focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all placeholder:text-slate-200" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email address</label>
                    <div className="relative group">
                      <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-primary transition-colors" />
                      <input type="email" required placeholder="sarah@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-2xl py-5 pl-12 pr-4 text-slate-900 font-bold focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all" />
                    </div>
                  </div>
                  <button type="submit" disabled={loading}
                    className="w-full bg-brand-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-brand-primary/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-30 flex items-center justify-center">
                    {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : 'Download Free Checklist'}
                    {!loading && <ArrowRight size={18} className="ml-2" />}
                  </button>
                </form>
                <p className="text-[10px] text-slate-300 font-medium text-center">No spam. Unsubscribe anytime.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-8 animate-in fade-in zoom-in-95 duration-700 max-w-lg mx-auto">
            <div className="w-24 h-24 bg-green-500/20 border border-green-500/30 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl shadow-green-500/10">
              <Check size={48} className="text-green-500" />
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-black tracking-tight text-slate-900">Checklist Downloading!</h2>
              <p className="text-slate-500 font-medium leading-relaxed">Your Product Forge Checklist is ready! We also sent a copy to <strong>{email}</strong> with bonus resources.</p>
            </div>
            <div className="pt-6 space-y-4">
              <a href="/preview" className="block bg-brand-primary text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-[1.02] transition-all active:scale-95 shadow-xl">Try the Full Product Architect {String.fromCharCode(8594)}</a>
              <a href="/" className="block text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-600 transition-all">Return to SheScale AI</a>
            </div>
            <p className="text-[10px] font-black text-slate-200 uppercase tracking-[0.4em]">Ready to launch? The Elite Sprint starts July 6th.</p>
          </div>
        )}
      </div>
      <div className="mt-20 flex items-center space-x-4 opacity-20">
        <img src="/favicon.svg" alt="SheScale" className="h-8 w-8 grayscale" />
        <div className="w-px h-6 bg-slate-300" />
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900">Built by SheScale AI</span>
      </div>
    </div>
  );
};
export default ProductForgeChecklist;
