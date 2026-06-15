import { useState, useEffect } from 'react';
import { FileText, Plus, Search, BookOpen, Clock, ChevronRight, X, Info } from 'lucide-react';

interface SOP {
  id: string;
  title: string;
  category: string;
  last_updated: string;
  steps: number;
  content: string;
}

const SOPBuilder = () => {
  const [sops, setSops] = useState<SOP[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSop, setSelectedSop] = useState<SOP | null>(null);

  useEffect(() => {
    fetchSops();
  }, []);

  const fetchSops = async () => {
    try {
      const res = await fetch('/api/sops');
      const data = await res.json();
      setSops(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-12 text-brand-secondary italic">Loading SOP library...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Guidelines Header */}
      <div className="bg-brand-primary/5 border border-brand-primary/20 p-6 rounded-3xl flex items-start space-x-4">
         <div className="p-3 bg-brand-primary/10 rounded-2xl text-brand-primary">
            <Info size={24} />
         </div>
         <div className="space-y-1">
            <h4 className="font-black text-brand-charcoal text-sm uppercase tracking-widest">SOP Guidelines</h4>
            <p className="text-brand-secondary text-xs leading-relaxed max-w-2xl">
               Standard Operating Procedures are the DNA of your empire. A good SOP should be: 
               <span className="font-bold text-brand-charcoal"> (1) Specific</span> enough for a new hire to follow, 
               <span className="font-bold text-brand-charcoal"> (2) Outcome-focused</span>, and 
               <span className="font-bold text-brand-charcoal"> (3) Updated</span> every 90 days. 
               Use the Aria Assistant below to draft new ones in seconds.
            </p>
         </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-brand-charcoal">SOP Library</h2>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-secondary" size={18} />
            <input 
              type="text" 
              placeholder="Search SOPs..." 
              className="pl-10 pr-4 py-2 bg-white border border-brand-bg-soft rounded-xl focus:ring-2 focus:ring-brand-primary/50 outline-none w-64 transition-all text-sm font-medium"
            />
          </div>
          <button className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-primary/90 transition-all flex items-center shadow-lg shadow-brand-primary/20 active:scale-95 text-sm">
            <Plus size={20} className="mr-2" /> Create SOP
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Marketing', 'Ops', 'Finance'].map(cat => (
          <div key={cat} className="bg-white p-6 rounded-2xl border border-brand-bg-soft shadow-sm">
            <h3 className="font-bold text-brand-charcoal mb-4 flex items-center">
              <span className="w-1.5 h-4 bg-brand-primary rounded-full mr-2"></span>
              {cat}
            </h3>
            <div className="space-y-3">
              {sops.filter(s => s.category === cat).map(sop => (
                <div 
                  key={sop.id} 
                  onClick={() => setSelectedSop(sop)}
                  className="p-4 rounded-xl bg-brand-bg-soft/10 border border-brand-bg-soft/30 hover:border-brand-primary/30 transition-all group cursor-pointer"
                >
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-bold text-sm text-brand-charcoal group-hover:text-brand-primary transition-colors">{sop.title}</p>
                    <ChevronRight size={14} className="text-brand-secondary" />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-bold text-brand-secondary/60">
                    <span className="flex items-center"><Clock size={10} className="mr-1" /> {new Date(sop.last_updated).toLocaleDateString()}</span>
                    <span>{sop.steps} steps</span>
                  </div>
                </div>
              ))}
              {sops.filter(s => s.category === cat).length === 0 && (
                <p className="text-xs italic text-brand-secondary text-center py-4">No SOPs in this category yet.</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Aria Widget */}
      <div className="bg-white border border-brand-bg-soft text-brand-charcoal p-8 rounded-3xl shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <BookOpen size={120} />
        </div>
        <div className="relative z-10 max-w-lg">
          <h3 className="text-xl font-bold mb-3 flex items-center">
            <FileText className="text-brand-primary mr-2" size={24} />
            Aria SOP Assistant
          </h3>
          <p className="text-brand-secondary text-sm mb-6 leading-relaxed">
            I can help you document your repetitive tasks automatically. Just describe what you do, or record a voice note, and I'll generate a structured SOP for you.
          </p>
          <button className="px-6 py-3 bg-brand-primary text-white rounded-xl text-sm font-bold hover:bg-brand-primary/90 transition-all shadow-lg shadow-brand-primary/20">
            Start AI Documentation
          </button>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedSop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-brand-charcoal/60 backdrop-blur-sm" onClick={() => setSelectedSop(null)}></div>
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-2xl relative z-10 animate-in zoom-in-95 duration-300">
             <div className="p-8 border-b border-brand-bg-soft flex justify-between items-center bg-brand-bg-soft/20">
                <div className="space-y-1">
                   <span className="bg-brand-primary/10 text-brand-primary text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">{selectedSop.category}</span>
                   <h3 className="text-2xl font-black text-brand-charcoal">{selectedSop.title}</h3>
                </div>
                <button onClick={() => setSelectedSop(null)} className="p-2 hover:bg-brand-bg-soft rounded-full transition-colors">
                   <X size={24} />
                </button>
             </div>
             <div className="p-8 overflow-y-auto max-h-[60vh] space-y-6">
                <div className="flex items-center space-x-6 text-xs font-bold text-brand-secondary">
                   <div className="flex items-center"><Clock size={14} className="mr-2" /> Last Updated: {new Date(selectedSop.last_updated).toLocaleDateString()}</div>
                   <div className="flex items-center"><FileText size={14} className="mr-2" /> {selectedSop.steps} Steps Total</div>
                </div>
                
                <div className="prose prose-slate max-w-none">
                   <p className="text-brand-charcoal/80 leading-relaxed font-medium">
                      {selectedSop.content || "This SOP is currently being detailed by Aria. Follow the steps below for execution..."}
                   </p>
                   
                   {/* Dummy Steps if content is empty */}
                   {!selectedSop.content && (
                     <div className="mt-8 space-y-4">
                        {[1,2,3].map(i => (
                          <div key={i} className="flex items-start space-x-4">
                             <div className="w-6 h-6 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary text-[10px] font-black flex-shrink-0 mt-0.5">{i}</div>
                             <div className="bg-brand-bg-soft/30 p-4 rounded-xl flex-1 border border-brand-bg-soft/50">
                                <div className="h-2 w-24 bg-brand-bg-soft rounded mb-2"></div>
                                <div className="h-2 w-full bg-brand-bg-soft/50 rounded"></div>
                             </div>
                          </div>
                        ))}
                     </div>
                   )}
                </div>
             </div>
             <div className="p-8 border-t border-brand-bg-soft flex justify-end space-x-3">
                <button className="px-6 py-3 border border-brand-bg-soft rounded-xl text-sm font-bold text-brand-secondary hover:bg-brand-bg-soft/50 transition-all">Export PDF</button>
                <button className="px-6 py-3 bg-brand-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-primary/20 hover:scale-[1.02] active:scale-95 transition-all">Edit SOP</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SOPBuilder;
